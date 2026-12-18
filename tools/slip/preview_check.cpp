// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: a check of SLIP's browser preview (tools/slip/build.sh runs it). It loads a natively built SLIP as the
// MPC's host does, opens its WAV browser on a made-up card and hears what each cursor position plays:
//   preview_check <slip.so> <card>   (the card: PerfectOS/Plugins, PerfectOS/Samples/a.wav and b.wav, 1 s each)
#include "mpc_vst2_abi.h"
#include "melodee_screen.h"
#include <chrono>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <dlfcn.h>
#include <thread>
#include <vector>

static int failures = 0;
static void check(bool ok, const char* what) { std::printf("%s %s\n", ok ? "PASS" : "FAIL", what); if (!ok) ++failures; }

static VstIntPtr host(AEffect*, VstInt32 op, VstInt32, VstIntPtr, void* ptr, float) {
    if (op == audioMasterVersion) return 2400;
    if (op == audioMasterCanDo && ptr && !std::strcmp((const char*)ptr, MELODEE_SCREEN_VST2_CANDO)) return 1;
    return 0;
}

int main(int argc, char** argv) {
    if (argc != 3) { std::fprintf(stderr, "usage: preview_check <slip.so> <card>\n"); return 2; }
    setenv("HOME", argv[2], 1);
    void* lib = dlopen(argv[1], RTLD_NOW | RTLD_LOCAL);
    if (!lib) { std::fprintf(stderr, "%s\n", dlerror()); return 1; }
    auto entry = (AEffect* (*)(audioMasterCallback))dlsym(lib, "VSTPluginMain");
    AEffect* e = entry ? entry(host) : nullptr;
    if (!e) { std::fprintf(stderr, "no VSTPluginMain\n"); return 1; }
    const int block = 256; const float rate = 44100;
    e->dispatcher(e, effOpen, 0, 0, nullptr, 0);
    e->dispatcher(e, effSetSampleRate, 0, 0, nullptr, rate);
    e->dispatcher(e, effSetBlockSize, 0, block, nullptr, 0);
    e->dispatcher(e, effMainsChanged, 0, 1, nullptr, 0);
    auto* screen = (const melodee_screen_t*)e->dispatcher(e, effVendorSpecific, MELODEE_SCREEN_VST2, 0, nullptr, 0);
    check(screen && screen->input && screen->draw, "SLIP has its screen");
    if (!screen) return 1;

    std::vector<float> l(block), r(block);
    float* outs[2] = {l.data(), r.data()};
    // `ms` of audio, as the host runs it (a block, a moment for the worker); its loudest sample
    auto run = [&](int ms) {
        float peak = 0;
        for (int done = 0; done < ms * int(rate) / 1000; done += block) {
            e->processReplacing(e, nullptr, outs, block);
            for (int n = 0; n < block; ++n) peak = std::fmax(peak, std::fmax(std::fabs(l[n]), std::fabs(r[n])));
            std::this_thread::sleep_for(std::chrono::milliseconds(5));
        }
        return peak;
    };
    auto in = [&](uint32_t kind, int value) { melodee_screen_input_t i{kind, value, 0}; screen->input(e, &i); run(250); };
    std::vector<uint32_t> pixels(320 * 218);
    auto shows = [&](bool) { melodee_screen_frame_t f{}; f.pixels = pixels.data(); f.width = 320; f.height = 218; f.stride = 320; return screen->draw(e, &f); };

    check(run(200) < 1e-4f, "silent before anything");
    in(MELODEE_SCREEN_PUSH, 0);                  // the browser, on the card: row 0 "Go to PerfectOS samples"
    in(MELODEE_SCREEN_PUSH, 0);                  // PerfectOS/Samples: Up, SD CARD, a.wav, b.wav, Clear, Close
    check(run(200) < 1e-4f, "the browser opens silent");
    in(MELODEE_SCREEN_WHEEL, 2);                 // a.wav
    check(run(200) > 0.1f, "the WAV under the cursor plays");
    check(shows(true), "the browser draws while it plays");
    in(MELODEE_SCREEN_WHEEL, 1);                 // b.wav
    check(run(200) > 0.1f, "the next WAV plays");
    in(MELODEE_SCREEN_WHEEL, -3);                // Up: a folder
    check(run(200) < 1e-4f, "a folder plays nothing");
    in(MELODEE_SCREEN_WHEEL, 2);                 // a.wav again
    check(run(200) > 0.1f, "back on a WAV, it plays from its start");
    run(1200);
    check(run(200) < 1e-4f, "a WAV plays once, to its end");
    in(MELODEE_SCREEN_WHEEL, 1);                 // b.wav
    check(run(100) > 0.1f, "b.wav plays");
    in(MELODEE_SCREEN_STEP, 1);                  // + closes the browser
    check(run(200) < 1e-4f, "closing the browser stops it");

    e->dispatcher(e, effMainsChanged, 0, 0, nullptr, 0);
    e->dispatcher(e, effClose, 0, 0, nullptr, 0);
    std::printf("%s\n", failures ? "SLIP preview: FAILED" : "SLIP preview: all checks passed");
    return failures ? 1 : 0;
}
