// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: the stem separator in the browser (songkit.js, stems-worker.js). The same separation as
// tools/stems/stems_engine.c (read it first: Spleeter's 4 stems on SpleeterRT, each stem its own network, every bin
// shared by the ratio of their estimates), cut into calls a page drives, since a page on perfectos.local cannot share
// memory between threads (no cross-origin isolation over plain http):
//
// - a network worker holds one of the four networks (nw_*): given a run's levels, it returns that network's mask;
// - the coordinator (co_*) holds a piece of the song: its spectrum, a run's levels to send out, the masks as they
//   come back, and the four stems once every mask is in.
//
// Several workers per network let a run's four networks, and several runs, go at once on the computer's cores.
#include <emscripten/emscripten.h>
#include <math.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>
#include "spleeter.h"
#include "stftFix.h"

enum { STEMS = 4, FRAMES = 512, MOST_PASSES = 2 };
static const int stem_net[STEMS] = {1, 2, 3, 0}; // DRUMS, BASS, MUSIC, VOCALS: networks vocals 0, drums 1, bass 2, other 3

static size_t bins = 1024, passes = 1, step = FRAMES;

static void settings(int best) {
    bins = best ? 1536 : 1024;
    passes = best ? 2 : 1;
    step = FRAMES / passes;
}

// ---- a network worker
static float* weights;
static uint16_t* halves;
static float *level_in, *mask_out;

static float half(uint16_t in) { // as stems_engine.c reads the model
    uint32_t bits = (uint32_t)(in & 0x7fff) << 13;
    bits += 0x38000000u;
    if (!(in & 0x7c00)) bits = 0;
    bits |= (uint32_t)(in & 0x8000) << 16;
    float out;
    memcpy(&out, &bits, sizeof out);
    return out;
}

EMSCRIPTEN_KEEPALIVE int nw_weight_count(void) { return (int)(getCoeffSize() / sizeof(float)); }
// Where the page puts one network's weights as the model file keeps them (half floats), then nw_load().
EMSCRIPTEN_KEEPALIVE uint16_t* nw_halves(void) {
    free(halves);
    halves = (uint16_t*)malloc((size_t)nw_weight_count() * sizeof(uint16_t));
    return halves;
}
EMSCRIPTEN_KEEPALIVE int nw_load(void) {
    const size_t count = (size_t)nw_weight_count();
    free(weights);
    weights = (float*)malloc(count * sizeof(float));
    if (!weights || !halves) return 0;
    for (size_t n = 0; n < count; n++) weights[n] = half(halves[n]);
    free(halves);
    halves = NULL;
    return 1;
}
// Where the page puts a run's levels (side x FRAMES x bins), then nw_run(), whose mask has the same shape.
EMSCRIPTEN_KEEPALIVE float* nw_level(int best) {
    settings(best);
    free(level_in);
    level_in = (float*)malloc(2 * FRAMES * bins * sizeof(float));
    return level_in;
}
EMSCRIPTEN_KEEPALIVE float* nw_run(void) {
    spleeter nn = (spleeter)allocateSpleeterStr();
    float* mask = NULL;
    if (!nn || !weights || !level_in) return NULL;
    initSpleeter(nn, bins, FRAMES, 1, (void*)weights);
    getMaskPtr(nn, &mask);
    processSpleeter(nn, level_in, mask);
    free(mask_out);
    mask_out = (float*)malloc(2 * FRAMES * bins * sizeof(float));
    if (mask_out) memcpy(mask_out, mask, 2 * FRAMES * bins * sizeof(float));
    freeSpleeter(nn);
    free(nn);
    return mask_out;
}

// ---- the coordinator: one piece of the song at a time
static OfflineSTFT* st;
static float* input;      // left, then right, `length` frames each
static size_t length;
static size_t frames, runs, segments;
static float *re[2], *im[2];
static float* (*estimates)[STEMS];
static unsigned char *in, *open_runs, *taken;
static uint16_t* share[STEMS];
static float *level, *stem_out;

static long run_start(size_t run) { return (long)(run * step) - (long)((passes - 1) * step); }
static float weight(size_t at) {
    if (passes == 1) return 1.0f;
    return 1.0f - fabsf(2.0f * (float)at + 1.0f - (float)FRAMES) / (float)FRAMES;
}
static int segment_ready(size_t segment) {
    for (size_t r = segment; r < segment + passes; r++)
        if (in[r] != STEMS) return 0;
    return 1;
}
static void share_segment(size_t segment) { // as stems_engine.c's
    const size_t first = segment * step;
    size_t last = first + step;
    if (last > frames) last = frames;
    for (size_t t = first; t < last; t++) {
        const float* from[MOST_PASSES][STEMS];
        float part[MOST_PASSES];
        float total = 0;
        for (size_t c = 0; c < passes; c++) {
            const size_t run = segment + c, at = (size_t)((long)t - run_start(run));
            part[c] = weight(at);
            total += part[c];
            for (int n = 0; n < STEMS; n++) from[c][n] = estimates[run][n] + at * bins;
        }
        for (size_t c = 0; c < passes; c++) part[c] /= total;
        for (int side = 0; side < 2; side++) {
            const float* r = re[side] + t * FFTSIZE;
            const float* i = im[side] + t * FFTSIZE;
            const size_t from_at = (size_t)side * FRAMES * bins, out = (t * 2 + (size_t)side) * bins;
            for (size_t bin = 0; bin < bins; bin++) {
                const float lv = hypotf(r[bin], i[bin]) * (float)FFTSIZE, power = lv * lv;
                float each[STEMS], sum = 1e-10f;
                for (int n = 0; n < STEMS; n++) {
                    float mask = 0;
                    for (size_t c = 0; c < passes; c++) mask += part[c] * from[c][n][from_at + bin];
                    each[n] = power * mask * mask + 1e-10f / STEMS;
                    sum += power * mask * mask;
                }
                for (int n = 0; n < STEMS; n++) share[n][out + bin] = (uint16_t)lrintf(65535.0f * each[n] / sum);
            }
        }
    }
}

EMSCRIPTEN_KEEPALIVE void co_end(void) {
    for (int s = 0; s < 2; s++) { free(re[s]); free(im[s]); re[s] = im[s] = NULL; }
    if (estimates)
        for (size_t r = 0; r < runs; r++)
            for (int n = 0; n < STEMS; n++) free(estimates[r][n]);
    free(estimates); estimates = NULL;
    free(in); free(open_runs); free(taken); in = open_runs = taken = NULL;
    for (int n = 0; n < STEMS; n++) { free(share[n]); share[n] = NULL; }
    free(input); input = NULL;
    free(level); level = NULL;
    free(stem_out); stem_out = NULL;
    runs = segments = frames = length = 0;
}

// Where the page puts the piece (`count` frames of left, then of right, 44.1 kHz), then co_analyse().
EMSCRIPTEN_KEEPALIVE float* co_input(int count, int best) {
    co_end();
    settings(best);
    if (!st) {
        st = (OfflineSTFT*)malloc(sizeof(OfflineSTFT));
        InitSTFT(st, 1);
    }
    length = (size_t)count;
    input = (float*)malloc(2 * length * sizeof(float));
    return input;
}

// The piece's spectrum: the number of runs to send out (each to the four networks), 0 if it failed.
EMSCRIPTEN_KEEPALIVE int co_analyse(void) {
    const size_t padded = FFTSIZE * (size_t)ceil((double)length / FFTSIZE) + 2 * FFTSIZE;
    float* side[2] = {(float*)calloc(padded, sizeof(float)), (float*)calloc(padded, sizeof(float))};
    if (!side[0] || !side[1]) return 0;
    memcpy(side[0] + FFTSIZE, input, length * sizeof(float));
    memcpy(side[1] + FFTSIZE, input + length, length * sizeof(float));
    free(input); input = NULL;
    frames = stft(st, side[0], side[1], padded, &re[0], &im[0], &re[1], &im[1]);
    free(side[0]); free(side[1]);
    if (!frames) return 0;
    segments = (frames + step - 1) / step;
    runs = segments + passes - 1;
    estimates = calloc(runs, sizeof *estimates);
    in = (unsigned char*)calloc(runs, 1);
    open_runs = (unsigned char*)calloc(runs, 1);
    taken = (unsigned char*)calloc(segments, 1);
    level = (float*)malloc(2 * FRAMES * bins * sizeof(float));
    if (!estimates || !in || !open_runs || !taken || !level) return 0;
    for (size_t s = 0; s < segments; s++)
        for (size_t r = s; r < s + passes; r++) open_runs[r]++;
    for (int n = 0; n < STEMS; n++) {
        share[n] = (uint16_t*)malloc(frames * 2 * bins * sizeof(uint16_t));
        if (!share[n]) return 0;
    }
    return (int)runs;
}
EMSCRIPTEN_KEEPALIVE int co_values(void) { return (int)(2 * FRAMES * bins); } // floats in a run's levels, and a mask

// A run's levels, as the networks take them (side, frame, bin); silence outside the sound.
EMSCRIPTEN_KEEPALIVE float* co_level(int run) {
    const long first = run_start((size_t)run);
    for (int side = 0; side < 2; side++)
        for (size_t t = 0; t < FRAMES; t++) {
            float* row = level + (size_t)side * FRAMES * bins + t * bins;
            const long frame = first + (long)t;
            if (frame < 0 || (size_t)frame >= frames) { memset(row, 0, bins * sizeof(float)); continue; }
            const float* r = re[side] + (size_t)frame * FFTSIZE;
            const float* i = im[side] + (size_t)frame * FFTSIZE;
            for (size_t bin = 0; bin < bins; bin++) row[bin] = hypotf(r[bin], i[bin]) * (float)FFTSIZE;
        }
    return level;
}

// Where the page puts network `net`'s mask of run `run`, then co_mask_in().
EMSCRIPTEN_KEEPALIVE float* co_mask(int run, int net) {
    free(estimates[run][net]);
    estimates[run][net] = (float*)malloc(2 * FRAMES * bins * sizeof(float));
    return estimates[run][net];
}
EMSCRIPTEN_KEEPALIVE void co_mask_in(int run) {
    if (++in[run] != STEMS) return;
    const size_t low = (size_t)run + 1 >= passes ? (size_t)run + 1 - passes : 0;
    for (size_t s = low; s <= (size_t)run && s < segments; s++) {
        if (taken[s] || !segment_ready(s)) continue;
        taken[s] = 1;
        share_segment(s);
        for (size_t r = s; r < s + passes; r++)
            if (--open_runs[r] == 0)
                for (int n = 0; n < STEMS; n++) { free(estimates[r][n]); estimates[r][n] = NULL; }
    }
}

// Stem `stem` (0 DRUMS, 1 BASS, 2 MUSIC, 3 VOCALS) of the piece, once every mask is in: `length` frames of left, then
// of right. NULL if it could not be made.
EMSCRIPTEN_KEEPALIVE float* co_stem(int stem) {
    const uint16_t* sh = share[stem_net[stem]];
    float *r2[2], *i2[2];
    for (int s = 0; s < 2; s++) {
        r2[s] = (float*)malloc(frames * FFTSIZE * sizeof(float));
        i2[s] = (float*)malloc(frames * FFTSIZE * sizeof(float));
        if (!r2[s] || !i2[s]) return NULL;
    }
    const size_t top = bins / 4;
    for (size_t t = 0; t < frames; t++)
        for (int s = 0; s < 2; s++) {
            const uint16_t* row = sh + (t * 2 + (size_t)s) * bins;
            const float *fr = re[s] + t * FFTSIZE, *fi = im[s] + t * FFTSIZE;
            float *tr = r2[s] + t * FFTSIZE, *ti = i2[s] + t * FFTSIZE;
            float high = 0;
            for (size_t bin = 0; bin < bins; bin++) {
                const float gain = (float)row[bin] * (1.0f / 65535.0f);
                tr[bin] = fr[bin] * gain;
                ti[bin] = fi[bin] * gain;
                if (bin >= bins - top) high += gain;
            }
            high /= (float)top;
            for (size_t bin = bins; bin < HALFWNDLEN; bin++) { tr[bin] = fr[bin] * high; ti[bin] = fi[bin] * high; }
            memset(tr + HALFWNDLEN, 0, (FFTSIZE - HALFWNDLEN) * sizeof(float));
            memset(ti + HALFWNDLEN, 0, (FFTSIZE - HALFWNDLEN) * sizeof(float));
        }
    float *left = NULL, *right = NULL;
    const size_t made = istft(st, r2[0], i2[0], r2[1], i2[1], frames, &left, &right);
    for (int s = 0; s < 2; s++) { free(r2[s]); free(i2[s]); }
    if (!left || !right || made < FFTSIZE + length) { free(left); free(right); return NULL; }
    free(stem_out);
    stem_out = (float*)malloc(2 * length * sizeof(float));
    if (stem_out) {
        memcpy(stem_out, left + FFTSIZE, length * sizeof(float));
        memcpy(stem_out + length, right + FFTSIZE, length * sizeof(float));
    }
    free(left); free(right);
    return stem_out;
}
