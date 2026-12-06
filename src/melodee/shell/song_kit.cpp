// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: a song made into stems and a drum kit (shell/song_kit.h).
#include "melodee/shell/song_kit.h"
#include "melodee/engine/auto_chop.h"
#include "melodee/engine/onsets.h"
#include "melodee/engine/sample_data.h"
#include "melodee/model/card_folders.h"
#include "melodee/model/project_file.h"
#include "melodee/shell/cover_art.h"
#include "melodee/shell/sample_decode.h"
#include "melodee/shell/sample_library.h"
#include "melodee/shell/stems.h"
#include <algorithm>
#include <cctype>
#include <chrono>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <filesystem>
#include <fstream>
#include <iterator>
#include <map>
#include <optional>

namespace melodee {
namespace {
namespace fs = std::filesystem;
constexpr unsigned rate = 44100;
constexpr unsigned overlap = 2 * rate;          // the pieces' crossfade
constexpr unsigned most_seconds = 600;          // ten minutes
constexpr const char* song_kit_charter = "Perfect'OS Song to Kit"; // song.ini's charter: a Beat-Train song made here
constexpr uint64_t headroom = uint64_t(192) << 20;

// 24-bit (or 16-bit) stereo PCM WAV written as it comes; its sizes are put in at the end.
class WavOut {
public:
    explicit WavOut(unsigned bits = 24) : width(bits == 16 ? 2 : 3) {}
    ~WavOut() { if (file) std::fclose(file); }
    bool open(const std::string& path) {
        file = std::fopen(path.c_str(), "wb");
        if (!file) return false;
        unsigned char header[44] {};
        return std::fwrite(header, 1, sizeof header, file) == sizeof header;
    }
    bool write(const float* left, const float* right, size_t frames) {
        std::vector<unsigned char> bytes(frames * 2 * width);
        for (size_t n = 0; n < frames; ++n)
            for (unsigned side = 0; side < 2; ++side) {
                const float v = std::clamp(side ? right[n] : left[n], -1.0f, 1.0f);
                unsigned char* at = &bytes[(n * 2 + side) * width];
                if (width == 2) { const int32_t s = int32_t(std::lrint(v * 32767.0f)); at[0] = uint8_t(s); at[1] = uint8_t(s >> 8); continue; }
                const int32_t s = int32_t(std::lrint(v * 8388607.0f));
                at[0] = uint8_t(s); at[1] = uint8_t(s >> 8); at[2] = uint8_t(s >> 16);
            }
        count += uint32_t(frames);
        return std::fwrite(bytes.data(), 1, bytes.size(), file) == bytes.size();
    }
    bool close() {
        if (!file) return false;
        const uint32_t data = count * 2 * width;
        unsigned char h[44];
        auto put32 = [&](int at, uint32_t v) { for (int i = 0; i < 4; ++i) h[at + i] = uint8_t(v >> (8 * i)); };
        auto put16 = [&](int at, uint16_t v) { h[at] = uint8_t(v); h[at + 1] = uint8_t(v >> 8); };
        std::memcpy(h, "RIFF", 4); put32(4, 36 + data); std::memcpy(h + 8, "WAVEfmt ", 8); put32(16, 16);
        put16(20, 1); put16(22, 2); put32(24, rate); put32(28, rate * 2 * width); put16(32, uint16_t(2 * width)); put16(34, uint16_t(8 * width));
        std::memcpy(h + 36, "data", 4); put32(40, data);
        bool fine = std::fseek(file, 0, SEEK_SET) == 0 && std::fwrite(h, 1, sizeof h, file) == sizeof h;
        fine = std::fclose(file) == 0 && fine;
        file = nullptr;
        return fine;
    }
    uint32_t frames() const { return count; }
private:
    std::FILE* file = nullptr;
    uint32_t count = 0;
    unsigned width;
};

// A name as a file's: no character a card's file system refuses, no space or dot at its end, at most `most` long.
std::string clean_name(const std::string& name, size_t most) {
    std::string clean;
    for (char c : name) {
        if (static_cast<unsigned char>(c) < 32) continue;
        clean += std::strchr("/\\:\"*?<>|", c) ? '-' : c;
    }
    if (clean.size() > most) clean.resize(most);
    while (!clean.empty() && (clean.back() == ' ' || clean.back() == '.')) clean.pop_back();
    while (!clean.empty() && clean.front() == ' ') clean.erase(clean.begin());
    return clean;
}

uint64_t memory_available() { // bytes; 0 where /proc does not say (a host)
    std::ifstream in("/proc/meminfo");
    std::string key;
    uint64_t kb = 0;
    while (in >> key >> kb) {
        if (key == "MemAvailable:") return kb * 1024;
        in.ignore(256, '\n');
    }
    return 0;
}

std::string relative_to(const std::string& path, const std::string& top) {
    const std::string lead = top + "/";
    return path.rfind(lead, 0) == 0 ? path.substr(lead.size()) : path;
}

void copy_text(char* to, size_t size, const std::string& text) {
    std::memset(to, 0, size);
    std::strncpy(to, text.c_str(), size - 1);
}

// The drum stem's hits, with what they sound like.
enum class HitKind { Kick, Snare, Hat, Cymbal, Perc };
struct Candidate {
    uint32_t frame = 0, gap = 0; // gap: frames to the next hit
    uint8_t strength = 0;
    HitSound sound;
    HitKind kind = HitKind::Perc;
    float score = 0;
    bool used = false;
    uint8_t air = 0; // its power over 7 kHz (measure_bands' scale): a hi-hat's, which a kick on its own hardly has
};

HitKind kind_of(const HitSound& s) {
    const int low = s.low, mid = s.mid, high = s.high;
    if (low >= mid + 8 && low >= high + 8) return HitKind::Kick;
    if (high >= mid + 4 && high >= low + 12) return s.ring >= 20 ? HitKind::Cymbal : HitKind::Hat;
    if (mid >= low - 4 && mid + 8 >= high) return HitKind::Snare;
    if (high > mid && high > low) return HitKind::Snare; // a clap, a snare's rattle
    return HitKind::Perc;
}

int distance(const HitSound& a, const HitSound& b) {
    return std::abs(a.low - b.low) + std::abs(a.mid - b.mid) + std::abs(a.high - b.high) + std::abs(a.ring - b.ring) / 2;
}

// The song's main sounds of a kind first, to play its beat again: the sound most of its hits share (the most others
// within a distance of 10), as its cleanest hit; then the next most common sound unlike those, and so on. What is
// left over goes by cleanness alone. Kicks and snares are mostly struck with a hi-hat, which would sound on their
// pads too: they are told apart by their body alone (low and mid bands, ring), and of a sound's hits the one with
// the least air (over 7 kHz, the hat's) is taken.
std::vector<Candidate*> pick(std::vector<Candidate>& all, HitKind kind, unsigned count) {
    const bool body = kind == HitKind::Kick || kind == HitKind::Snare;
    auto apart = [&](const Candidate* a, const Candidate* b) {
        return body ? std::abs(a->sound.low - b->sound.low) + std::abs(a->sound.mid - b->sound.mid) + std::abs(a->sound.ring - b->sound.ring) / 2
                    : distance(a->sound, b->sound);
    };
    auto better = [&](const Candidate* a, const Candidate* b) { // a over b
        if (body && std::abs(int(a->air) - int(b->air)) >= 8) return a->air < b->air; // 2 dB less hat
        return a->score > b->score;
    };
    std::vector<Candidate*> of;
    for (auto& c : all) if (c.kind == kind && !c.used) of.push_back(&c);
    std::vector<unsigned> shared(of.size(), 0);
    for (size_t i = 0; i < of.size(); ++i)
        for (size_t j = i + 1; j < of.size(); ++j)
            if (apart(of[i], of[j]) <= 10) { ++shared[i]; ++shared[j]; }
    std::vector<Candidate*> chosen;
    auto unlike_chosen = [&](const Candidate* c) {
        for (auto* d : chosen) if (apart(c, d) <= 10) return false;
        return true;
    };
    while (chosen.size() < count) {
        size_t most = of.size();
        for (size_t i = 0; i < of.size(); ++i)
            if (!of[i]->used && unlike_chosen(of[i]) && (most == of.size() || shared[i] > shared[most])) most = i;
        if (most == of.size() || shared[most] < 2) break; // a sound heard once or twice is no part of the beat
        Candidate* best = nullptr;
        for (auto* c : of)
            if (!c->used && unlike_chosen(c) && apart(c, of[most]) <= 10 && (!best || better(c, best))) best = c;
        best->used = true;
        chosen.push_back(best);
    }
    std::sort(of.begin(), of.end(), [](const Candidate* a, const Candidate* b) { return a->score > b->score; });
    for (int pass = 0; pass < 2 && chosen.size() < count; ++pass)
        for (auto* c : of) {
            if (chosen.size() >= count) break;
            if (c->used) continue;
            if (pass == 0 && !unlike_chosen(c)) continue;
            c->used = true;
            chosen.push_back(c);
        }
    return chosen;
}

// A hit's three bands measured again on the stem itself, as find_hits_in's top out on loud hits (a loud kick and a
// loud snare both read 255, 255, 255): the power under 150 Hz, from 150 Hz to 2.5 kHz and above, in the 30 ms
// after the hit (one-pole splits, run from 10 ms before), 4 a dB from -60 dB.
void measure_bands(const SampleData& drums, uint32_t frame, HitSound& sound, uint8_t& air) {
    const float kl = std::exp(-2.0f * 3.14159265f * 150.0f / rate), kh = std::exp(-2.0f * 3.14159265f * 2500.0f / rate),
                ka = std::exp(-2.0f * 3.14159265f * 7000.0f / rate);
    float l = 0, h = 0, a = 0;
    double power[4] = {0, 0, 0, 0};
    const uint32_t from = frame > 441 ? frame - 441 : 0, to = std::min<uint32_t>(drums.frames, frame + 1323);
    for (uint32_t n = from; n < to; ++n) {
        const float v = 0.5f * (drums.left[n] + (drums.right.empty() ? drums.left[n] : drums.right[n]));
        l = (1 - kl) * v + kl * l;
        h = (1 - kh) * v + kh * h;
        a = (1 - ka) * v + ka * a;
        if (n < frame) continue;
        power[0] += double(l) * l; power[1] += double(h - l) * (h - l); power[2] += double(v - h) * (v - h); power[3] += double(v - a) * (v - a);
    }
    const double count = std::max<uint32_t>(1, to - std::max(from, frame));
    uint8_t* bands[4] = {&sound.low, &sound.mid, &sound.high, &air};
    for (int b = 0; b < 4; ++b)
        *bands[b] = uint8_t(std::clamp(std::lround(4.0 * (10.0 * std::log10(power[b] / count + 1e-12) + 60.0)), 0L, 255L));
}

// The drum stem's hits through the song (find_hits_in, 30 s at a time), sorted, with their kind, and its tempo.
std::string drum_hits(const std::string& path, const std::atomic<bool>& cancelled, SampleData& drums,
                      std::vector<Candidate>& hits, unsigned& bpm) {
    if (auto failed = read_wav(path, drums, most_seconds + 10); !failed.empty()) return "The drum stem could not be read";
    std::vector<unsigned> tempos;
    const uint32_t window = 30 * rate;
    for (uint32_t from = 0; from < drums.frames; from += window) {
        if (cancelled.load()) return "stopped";
        const uint32_t to = std::min<uint32_t>(drums.frames, from + window);
        if (to - from < rate) break;
        std::vector<float> mono(to - from);
        for (uint32_t n = from; n < to; ++n) mono[n - from] = drums.left[n] + drums.right[n];
        std::array<Hit, max_hits> found {};
        BeatGrid beats;
        AutoRead autos;
        const unsigned count = find_hits_in(mono, found, beats, &autos);
        if (beats.found()) tempos.push_back(beats.tempo);
        for (unsigned k = 0; k < count; ++k) {
            Candidate c;
            c.frame = from + found[k].frame;
            c.strength = found[k].strength;
            if (k < autos.sounds.size()) c.sound = autos.sounds[k]; // its ring
            measure_bands(drums, c.frame, c.sound, c.air);
            hits.push_back(c);
        }
    }
    { // a "hit" 30 dB under the loudest is the stem's leftovers, no drum
        auto loudest = [](const Candidate& c) { return std::max({c.sound.low, c.sound.mid, c.sound.high}); };
        uint8_t top = 0;
        for (const auto& c : hits) top = std::max(top, loudest(c));
        hits.erase(std::remove_if(hits.begin(), hits.end(), [&](const Candidate& c) { return loudest(c) + 120 < top; }), hits.end());
    }
    if (hits.empty()) return "No drum hits found in the song";
    std::sort(hits.begin(), hits.end(), [](const Candidate& a, const Candidate& b) { return a.frame < b.frame; });
    for (size_t k = 0; k < hits.size(); ++k) {
        hits[k].gap = k + 1 < hits.size() ? hits[k + 1].frame - hits[k].frame : drums.frames - hits[k].frame;
        hits[k].kind = kind_of(hits[k].sound);
        hits[k].score = float(hits[k].strength) + std::min(1000.0f * hits[k].gap / rate, 250.0f) / 5.0f;
    }
    // The kicks by the song's own measure as well: a kick with some body (most hip-hop kicks) is under the absolute
    // rule, its low band little above its mid one, as those bands are measured. So the hits split in two by how far
    // their low band stands over their mid one (two means); where the low group stands clearly apart (6 or more), is
    // the louder in its low band and leans low, its snares and percs are kicks.
    {
        std::vector<int> tilt;
        for (const auto& h : hits) tilt.push_back(int(h.sound.low) - int(h.sound.mid));
        double lo = *std::min_element(tilt.begin(), tilt.end()), hi = *std::max_element(tilt.begin(), tilt.end());
        for (int round = 0; round < 20 && hi > lo; ++round) {
            double sum[2] = {0, 0}; unsigned count[2] = {0, 0};
            for (int t : tilt) { const int side = std::abs(t - hi) < std::abs(t - lo); sum[side] += t; ++count[side]; }
            if (!count[0] || !count[1]) break;
            lo = sum[0] / count[0]; hi = sum[1] / count[1];
        }
        if (hi - lo >= 6) {
            const double line = (lo + hi) / 2;
            double low_in[2] = {0, 0}; unsigned n_in[2] = {0, 0};
            for (size_t k = 0; k < hits.size(); ++k) { const int side = tilt[k] > line; low_in[side] += hits[k].sound.low; ++n_in[side]; }
            const bool louder = n_in[0] && n_in[1] && low_in[1] / n_in[1] > low_in[0] / n_in[0];
            for (size_t k = 0; k < hits.size() && louder; ++k) {
                auto& h = hits[k];
                if (tilt[k] > line && tilt[k] >= 0 && h.sound.low >= h.sound.high + 8 && (h.kind == HitKind::Snare || h.kind == HitKind::Perc))
                    h.kind = HitKind::Kick;
            }
        }
    }
    if (!tempos.empty()) {
        std::nth_element(tempos.begin(), tempos.begin() + tempos.size() / 2, tempos.end());
        bpm = (tempos[tempos.size() / 2] + 5) / 10;
    }
    return {};
}

// Whether a Beat-Train song folder was made here (its song.ini's charter).
bool made_here(const std::string& folder) {
    std::ifstream ini(folder + "/song.ini");
    std::string line;
    while (std::getline(ini, line)) if (line.find(song_kit_charter) != std::string::npos) return true;
    return false;
}

// Where a kit's Beat-Train song goes: BeatTrain/Songs/<name>, its own again if made here, else "<name> 2" ...
std::string beattrain_folder(const std::string& card_top, const std::string& name) {
    const std::string songs = card_top + "/BeatTrain/Songs";
    std::error_code error;
    for (unsigned n = 1; n < 100; ++n) {
        const std::string tried = songs + "/" + name + (n > 1 ? " " + std::to_string(n) : std::string());
        if (!fs::exists(tried, error) || made_here(tried)) return tried;
    }
    return {};
}

// A Beat-Train song (beattrain.js; the open song.ini + notes.mid drum chart format) from the drum stem's hits: the
// four stems as its audio (drums.wav the part the player mutes), its chart at four levels. Lanes: kick 0, snare 1
// (red), hat 2 (yellow), perc 3 (blue, a tom: marked 111 as pro drums do), cymbal 4 (green, a cymbal: the orange
// pad); Expert 96.., Hard 84.., Medium 72.., Easy 60.. And its pad sounds, as Beat-Train and Trackyard keep them:
// sounds/kick, red, yellow, blue, orange and green.wav, 16-bit, the kit's own one shots from `kit_dir`.
// Perfect'OS: a pad sound for the Beat-Train page, one of sounds/kick, red, yellow, orange, blue and green: a one shot
// of the kit and its pad's gain (hundredths of a dB), so the page plays it as loud as the MPC does.
struct BeatTrainVoice { std::string path; int gain = 0; };
using BeatTrainVoices = std::array<BeatTrainVoice, 6>; // kick, red, yellow, orange, blue, green

std::string write_beattrain(const std::string& folder, const std::string& name, const std::vector<Candidate>& hits,
                            unsigned bpm, const std::array<std::string, 4>& stem_paths, const std::string& kit_dir,
                            const BeatTrainVoices* chosen = nullptr) {
    struct Note { uint32_t frame; uint8_t lane; uint8_t strength; };
    std::vector<Note> notes;
    // A kick or snare struck with a hi-hat is one attack in the stem, so one hit, and the hat's note would be lost:
    // a kick with nearly a hat's air (over 7 kHz, 6 dB under the hats' median at most) has its hat; a snare (bright
    // of its own) has one where hats go on either side of it, an eighth away, as a hat played in eighths does.
    uint8_t hat_air = 0;
    {
        std::vector<uint8_t> airs;
        for (const auto& h : hits) if (h.kind == HitKind::Hat) airs.push_back(h.air);
        if (airs.size() >= 4) { std::nth_element(airs.begin(), airs.begin() + airs.size() / 2, airs.end()); hat_air = airs[airs.size() / 2]; }
    }
    // Snares 6 dB or more under the song's usual snare (its median mid band) are ghost notes, a flam's first stroke or
    // some other sound read as one: not charted, so the red lane has the backbeat the song has.
    uint8_t usual_snare = 0;
    {
        std::vector<uint8_t> mids;
        for (const auto& h : hits) if (h.kind == HitKind::Snare) mids.push_back(h.sound.mid);
        if (mids.size() >= 4) { std::nth_element(mids.begin(), mids.begin() + mids.size() / 2, mids.end()); usual_snare = mids[mids.size() / 2]; }
    }
    // Perfect'OS: a softer snare on a beat (the beats as the usual snares fall, within 8 % of one) is the backbeat
    // played softer or another snare, not a ghost note: it stays.
    double beat_phase = -1;
    const double beat = bpm >= 40 && bpm <= 250 ? 60.0 * rate / bpm : 0;
    if (beat > 0) {
        double c = 0, s = 0;
        for (const auto& h : hits)
            if (h.kind == HitKind::Snare && h.sound.mid + 24 >= usual_snare) {
                const double a = 2 * 3.14159265358979 * std::fmod(double(h.frame), beat) / beat;
                c += std::cos(a); s += std::sin(a);
            }
        if (c != 0 || s != 0) beat_phase = std::fmod(std::atan2(s, c) / (2 * 3.14159265358979) + 1.0, 1.0) * beat;
    }
    auto on_beat = [&](uint32_t frame) {
        if (beat_phase < 0) return false;
        const double off = std::fmod(double(frame) - beat_phase + 64 * beat, beat);
        return std::min(off, beat - off) < 0.08 * beat;
    };
    for (const auto& h : hits) {
        static const uint8_t lanes[] = {0, 1, 2, 4, 3}; // HitKind: Kick, Snare, Hat, Cymbal, Perc
        if (h.kind == HitKind::Snare && h.sound.mid + 24 < usual_snare && !on_beat(h.frame)) continue;
        notes.push_back({h.frame, lanes[int(h.kind)], h.strength});
        if (hat_air && h.kind == HitKind::Kick && h.air + 24 >= hat_air) notes.push_back({h.frame, 2, h.strength});
    }
    if (hat_air && bpm >= 40 && bpm <= 250) {
        const double eighth = 30.0 * rate / bpm;
        std::vector<uint32_t> hats;
        for (const auto& n : notes) if (n.lane == 2) hats.push_back(n.frame);
        std::sort(hats.begin(), hats.end());
        auto hat_near = [&](double at) {
            auto it = std::lower_bound(hats.begin(), hats.end(), uint32_t(std::max(0.0, at - eighth * 0.2)));
            return it != hats.end() && double(*it) <= at + eighth * 0.2;
        };
        const size_t count = notes.size();
        for (size_t k = 0; k < count; ++k)
            if (notes[k].lane == 1 && hat_near(notes[k].frame - eighth) && hat_near(notes[k].frame + eighth))
                notes.push_back({notes[k].frame, 2, notes[k].strength});
        std::sort(notes.begin(), notes.end(), [](const Note& a, const Note& b) { return a.frame < b.frame; });
    }
    if (notes.empty()) return "No drum hits";
    { // Perfect'OS: two notes of a lane closer than a pad is struck twice (0.7 of a sixteenth, 80 ms at least): one hit
      // read twice, or a run nobody plays; the first stays
        const double apart = std::max(0.08, bpm >= 40 && bpm <= 250 ? 0.7 * 15.0 / bpm : 0.0) * rate;
        std::array<double, 5> last;
        last.fill(-1e18);
        std::vector<Note> kept;
        for (const auto& n : notes) {
            if (double(n.frame) - last[n.lane] < apart) continue;
            last[n.lane] = double(n.frame);
            kept.push_back(n);
        }
        notes.swap(kept);
    }
    // The levels: Expert every note; Hard leaves out the weakest hats and percs; Medium kick, snare and hats with a
    // quarter second between notes; Easy kick and snare, 0.4 s apart.
    std::vector<uint8_t> soft;
    for (const auto& n : notes) if (n.lane >= 2) soft.push_back(n.strength);
    uint8_t soft_line = 0;
    if (!soft.empty()) { std::nth_element(soft.begin(), soft.begin() + soft.size() / 4, soft.end()); soft_line = soft[soft.size() / 4]; }
    const unsigned tempo = bpm >= 40 && bpm <= 250 ? bpm : 120;
    auto tick_of = [&](uint32_t frame) { return uint32_t(std::lround(double(frame) / rate * tempo / 60.0 * 480.0)); };
    struct Event { uint32_t tick; uint8_t on; uint8_t key; };
    std::vector<Event> events;
    for (int level = 0; level < 4; ++level) { // Easy, Medium, Hard, Expert
        const uint8_t base = uint8_t(60 + 12 * level);
        const double apart = level == 0 ? 0.4 : level == 1 ? 0.25 : 0;
        uint32_t last = 0;
        bool any = false;
        for (const auto& n : notes) {
            if (level == 2 && n.lane >= 2 && n.strength < soft_line) continue;
            if (level == 1 && n.lane >= 3) continue;
            if (level == 0 && n.lane >= 2) continue;
            if (apart > 0 && any && n.frame != last && double(n.frame - last) / rate < apart) continue;
            any = true;
            last = n.frame;
            const uint32_t t = tick_of(n.frame);
            events.push_back({t, 1, uint8_t(base + n.lane)});
            events.push_back({t + 60, 0, uint8_t(base + n.lane)});
            if (level == 3 && n.lane == 3) { events.push_back({t, 1, 111}); events.push_back({t + 60, 0, 111}); } // a tom
        }
    }
    std::sort(events.begin(), events.end(), [](const Event& a, const Event& b) {
        return a.tick != b.tick ? a.tick < b.tick : a.on < b.on; });
    auto var = [](std::string& out, uint32_t v) {
        char bytes[5]; int n = 0;
        bytes[n++] = char(v & 0x7F);
        while (v >>= 7) bytes[n++] = char(0x80 | (v & 0x7F));
        while (n) out += bytes[--n];
    };
    auto track = [](const std::string& data) {
        std::string out = "MTrk";
        const uint32_t size = uint32_t(data.size());
        for (int i = 3; i >= 0; --i) out += char(size >> (8 * i));
        return out + data;
    };
    std::string tempo_track;
    var(tempo_track, 0);
    const uint32_t us = 60000000u / tempo;
    tempo_track += std::string("\xFF\x51\x03", 3) + char(us >> 16) + char(us >> 8) + char(us);
    var(tempo_track, 0);
    tempo_track += std::string("\xFF\x2F\x00", 3);
    std::string drums_track;
    var(drums_track, 0);
    drums_track += std::string("\xFF\x03", 2) + char(10) + "PART DRUMS";
    uint32_t at = 0;
    for (const auto& e : events) {
        var(drums_track, e.tick - at);
        at = e.tick;
        drums_track += char(e.on ? 0x99 : 0x89);
        drums_track += char(e.key);
        drums_track += char(e.on ? 100 : 0);
    }
    var(drums_track, 0);
    drums_track += std::string("\xFF\x2F\x00", 3);
    std::string midi = std::string("MThd\0\0\0\6\0\1\0\2\x01\xE0", 14) + track(tempo_track) + track(drums_track);

    std::error_code error;
    fs::create_directories(folder, error);
    if (error) return "Could not write to the SD card";
    {
        std::ofstream out(folder + "/notes.mid", std::ios::binary | std::ios::trunc);
        out.write(midi.data(), std::streamsize(midi.size()));
        if (!out) return "Could not write to the SD card";
    }
    {
        std::ofstream ini(folder + "/song.ini", std::ios::trunc);
        ini << "[song]\nname = " << name << "\nartist = \ncharter = " << song_kit_charter << "\ndelay = 0\npro_drums = True\n";
        if (!ini) return "Could not write to the SD card";
    }
    static const char* const audio[] = {"drums.wav", "bass.wav", "music.wav", "vocals.wav"};
    for (unsigned s = 0; s < stem_count; ++s) {
        fs::copy_file(stem_paths[s], folder + "/" + audio[s], fs::copy_options::overwrite_existing, error);
        if (error) return "Could not copy the stems";
    }
    // The pad sounds: each colour's first one shot of its kind in the kit, else the next likest.
    static const std::pair<const char*, std::array<const char*, 3>> voices[] = {
        {"kick", {"KICK 1", "KICK 2", ""}}, {"red", {"SNARE 1", "SNARE 2", ""}}, {"yellow", {"HAT 1", "OPEN HAT 1", "HAT 2"}},
        {"blue", {"PERC 1", "SNARE 2", "SNARE 3"}}, {"orange", {"CYMBAL 1", "OPEN HAT 1", "HAT 2"}}, {"green", {"PERC 2", "PERC 1", ""}},
    };
    fs::remove_all(folder + "/sounds", error);
    auto write_voice = [&](const char* voice, const std::string& shot, int gain) -> int { // 1 written, 0 not there, -1 failed
        SampleData data;
        if (shot.empty() || !fs::exists(shot, error) || !read_wav(shot, data, 10).empty() || data.frames == 0) return 0;
        const float g = std::pow(10.0f, float(gain) / 2000.0f);
        std::vector<float> left = data.left, right = data.right.empty() ? data.left : data.right;
        for (auto& v : left) v *= g;
        for (auto& v : right) v *= g;
        fs::create_directories(folder + "/sounds", error);
        WavOut out(16);
        if (!out.open(folder + "/sounds/" + voice + ".wav") || !out.write(left.data(), right.data(), data.frames) || !out.close()) return -1;
        return 1;
    };
    static const char* const chosen_names[] = {"kick", "red", "yellow", "orange", "blue", "green"};
    if (chosen) { // the MPC's own pads (bank A): the page sounds as the MPC
        for (unsigned v = 0; v < 6; ++v)
            if (write_voice(chosen_names[v], (*chosen)[v].path, (*chosen)[v].gain) < 0) return "Could not write to the SD card";
        return {};
    }
    for (const auto& [voice, words] : voices) {
        for (const char* word : words) {
            if (!*word) continue;
            const int done = write_voice(voice, kit_dir + "/" + name + " " + word + ".wav", 0);
            if (done < 0) return "Could not write to the SD card";
            if (done) break;
        }
    }
    return {};
}

// A CRC-32 as zip files keep.
uint32_t crc32_of(const std::vector<char>& bytes) {
    static uint32_t table[256];
    static bool made = false;
    if (!made) {
        for (uint32_t n = 0; n < 256; ++n) {
            uint32_t c = n;
            for (int k = 0; k < 8; ++k) c = c & 1 ? 0xEDB88320u ^ (c >> 1) : c >> 1;
            table[n] = c;
        }
        made = true;
    }
    uint32_t crc = 0xFFFFFFFFu;
    for (char b : bytes) crc = table[(crc ^ uint8_t(b)) & 0xFF] ^ (crc >> 8);
    return crc ^ 0xFFFFFFFFu;
}
// Perfect'OS: a kit's sounds laid out on the pads for a drummer. `words` names each pad of `kit` (KICK, SNARE, HAT,
// OPEN HAT, CYMBAL, PERC). The MPC layout: 1 kick, 2 snare, 3 hi-hat, 4 cymbal, 5 tom, 6 a second snare (a clap),
// 7 open hat, 8 floor tom; Beat-Train's (beattrain = true, as the Beat-Train app): 1 snare, 2 hi-hat, 3 tom,
// 4 cymbal, 5 kick, 6 and 7 as above, 8 floor tom. Pads 9-16: more of each. `from` gets each pad's pad in `kit`, or -1.
BankFile drum_layout(const BankFile& kit, const std::array<std::string, 16>& words, bool beattrain, std::array<int, 16>& from) {
    auto of = [&](std::initializer_list<const char*> kinds) {
        std::vector<unsigned> found;
        for (const char* kind : kinds)
            for (unsigned pad = 0; pad < 16; ++pad) if (words[pad] == kind) found.push_back(pad);
        return found;
    };
    const std::vector<unsigned> kicks = of({"KICK"}), snares = of({"SNARE"}), hats = of({"HAT", "OPEN HAT"}),
                                percs = of({"PERC", "SNARE"}), cymbals = of({"CYMBAL", "OPEN HAT", "PERC"}),
                                open = of({"OPEN HAT", "HAT"});
    BankFile out;
    copy_text(out.name, sizeof out.name, beattrain ? "BEAT-TRAIN" : "KIT");
    from.fill(-1);
    unsigned refs = 0;
    std::array<bool, 16> taken {};
    auto place = [&](unsigned to, const std::vector<unsigned>& sounds) { // a sound not on a pad yet first
        if (sounds.empty()) return;
        unsigned pad = 16;
        for (unsigned candidate : sounds) if (pad == 16 && !taken[candidate]) pad = candidate;
        if (pad == 16 && to >= 8) // pads 9-16: any sound of the kit not on a pad yet rather than one twice
            for (unsigned other = 0; other < 16 && pad == 16; ++other) if (!words[other].empty() && !taken[other]) pad = other;
        if (pad == 16) pad = sounds[0];
        taken[pad] = true;
        from[to] = int(pad);
        out.samples[refs] = kit.samples[kit.pads[pad].sample];
        out.pads[to] = kit.pads[pad];
        out.pads[to].sample = uint16_t(refs++);
    };
    if (beattrain) {
        place(4, kicks); place(0, snares); place(1, hats); place(3, cymbals); // the beat's main sounds
        place(2, percs); place(7, percs);
        place(5, snares); place(6, open); place(12, kicks); place(9, hats);
        place(8, snares); place(10, percs); place(11, cymbals); place(13, kicks); place(14, hats); place(15, percs);
    } else {
        place(0, kicks); place(1, snares); place(2, hats); place(3, cymbals); // the beat's main sounds
        place(4, percs); place(7, percs);
        place(5, snares); place(6, open); place(8, kicks); place(10, hats);
        place(9, snares); place(11, percs); place(15, cymbals); place(12, kicks); place(14, hats); place(13, percs);
    }
    return out;
}
} // namespace

SongKit::~SongKit() {
    cancelled.store(true);
    if (worker.joinable()) worker.join();
}

bool SongKit::start(const std::string& source, const std::string& card_top, const std::string& name, bool best, std::string& why) {
    if (running.load()) { why = "A song is being made into a kit"; return false; }
    if (worker.joinable()) worker.join();
    std::error_code error;
    if (!fs::is_regular_file(source, error)) { why = "No such file"; return false; }
    Job job {source, card_top, clean_name(name.empty() ? fs::path(source).stem().string() : name, 20), best, {}};
    if (job.name.empty()) job.name = "SONG";
    return begin(job);
}

bool SongKit::start_kit(const std::array<std::string, 4>& stems, const std::string& card_top, const std::string& name, std::string& why) {
    if (running.load()) { why = "A song is being made into a kit"; return false; }
    if (worker.joinable()) worker.join();
    std::error_code error;
    for (const auto& stem : stems)
        if (!fs::is_regular_file(stem, error)) { why = "A stem is missing on the card"; return false; }
    Job job {stems[0], card_top, clean_name(name, 20), false, stems};
    if (job.name.empty()) job.name = "SONG";
    return begin(job);
}

bool SongKit::start_chart(const std::string& card_top, const std::string& name, std::string& why) {
    if (running.load()) { why = "A song is being made into a kit"; return false; }
    if (worker.joinable()) worker.join();
    const std::string samples = samples_folder(card_top);
    if (samples.empty() || name.empty() || name.find('/') != std::string::npos || name[0] == '.') { why = "No such kit"; return false; }
    Job job {{}, card_top, name, false, {}, true};
    std::error_code error;
    for (unsigned s = 0; s < stem_count; ++s) {
        job.given[s] = samples + "/Stems/" + name + " " + stem_name(s) + ".wav";
        if (!fs::is_regular_file(job.given[s], error)) { why = "The kit's stems are not in Samples/Stems"; return false; }
    }
    return begin(job);
}

bool SongKit::begin(const Job& job) {
    cancelled.store(false);
    finished.store(false);
    {
        std::lock_guard<std::mutex> held(lock);
        state = SongKitStatus {};
        state.busy = true;
        state.phase = "read";
        state.name = job.name;
    }
    running.store(true);
    worker = std::thread([this, job] { run(job); });
    return true;
}

SongKitStatus SongKit::status() const {
    std::lock_guard<std::mutex> held(lock);
    return state;
}

void SongKit::set(const std::function<void(SongKitStatus&)>& change) {
    std::lock_guard<std::mutex> held(lock);
    change(state);
}

void SongKit::run(Job job) {
    const std::string failed = work(job);
    set([&](SongKitStatus& s) {
        s.busy = false;
        s.error = failed;
        if (failed.empty()) { s.phase = "done"; s.fraction = 1; s.seconds_left = 0; }
    });
    if (failed.empty()) finished.store(true);
    running.store(false);
}

std::string SongKit::work(const Job& job) {
    const std::string samples = samples_folder(job.card_top);
    if (samples.empty()) return "No SD card";
    if (job.chart_only) { // a kit made before: its Beat-Train song alone
        set([&](SongKitStatus& st) { st.phase = "chart"; st.fraction = 0.1f; st.seconds_left = 15; });
        SampleData drums;
        std::vector<Candidate> hits;
        unsigned bpm = 0;
        if (auto failed = drum_hits(job.given[0], cancelled, drums, hits, bpm); !failed.empty()) return failed;
        const std::string song = beattrain_folder(job.card_top, job.name);
        if (song.empty()) return "No free name in BeatTrain/Songs";
        set([&](SongKitStatus& st) { st.fraction = 0.6f; st.seconds_left = 5; st.bpm = bpm; });
        if (auto failed = write_beattrain(song, job.name, hits, bpm, job.given, samples + "/Song Kits/" + job.name); !failed.empty()) return failed;
        set([&](SongKitStatus& st) { st.beattrain = relative_to(song, job.card_top); });
        return {};
    }
    if (!job.given[0].empty()) { // the stems are there (separated on the computer): the kit alone
        std::error_code error;
        const std::string kits_dir = samples + "/Song Kits", banks_dir = samples + "/Banks";
        fs::create_directories(kits_dir, error);
        fs::create_directories(banks_dir, error);
        std::string name;
        for (unsigned n = 1; n < 1000 && name.empty(); ++n) {
            const std::string tried = job.name + (n > 1 ? " " + std::to_string(n) : std::string());
            if (!fs::exists(kits_dir + "/" + tried, error)) name = tried;
        }
        if (name.empty()) return "No free name";
        std::array<uint32_t, stem_count> frames {};
        std::array<std::string, stem_count> rel;
        for (unsigned s = 0; s < stem_count; ++s) {
            AudioReader stem;
            if (!stem.open(job.given[s], most_seconds + 10).empty()) return std::string("Cannot read the ") + stem_name(s) + " stem";
            frames[s] = uint32_t(uint64_t(stem.frames()) * rate / std::max(1u, stem.rate()));
            rel[s] = relative_to(job.given[s], job.card_top);
        }
        const std::string kit_dir = kits_dir + "/" + name;
        set([&](SongKitStatus& st) { st.name = name; st.phase = "kit"; st.fraction = 0.1f; st.seconds_left = 10; st.stems = rel;
                                     st.kit_folder = relative_to(kit_dir, job.card_top); });
        return make_kit(job, name, job.given, frames, kit_dir, banks_dir);
    }
    AudioReader reader;
    if (auto failed = reader.open(job.source, most_seconds); !failed.empty()) return "Cannot read the song: " + failed;
    const unsigned own_rate = reader.rate();
    if (!own_rate || !reader.frames()) return "Cannot read the song";
    const uint64_t whole = uint64_t(reader.frames()) * rate / own_rate; // 44.1 kHz frames, about
    if (whole < 4 * rate) return "The song is under four seconds";

    // The program and its model, as STEMS finds them.
    StemsJob proto;
    proto.engine = SampleLibrary::stems_program(job.card_top);
    std::error_code error;
    if (proto.engine.empty() || !fs::is_regular_file(proto.engine, error)) return "No stems program on the card";
    const char* model = std::getenv("MELODEE_STEMS_MODEL");
    proto.model = model && *model ? std::string(model) : (fs::path(proto.engine).parent_path() / "spleeter-4stems.f16").string();
    if (!fs::is_regular_file(proto.model, error)) return "No stems model on the card";
    const char* run_in = std::getenv("MELODEE_STEMS_WORK");
    proto.work = std::string(run_in && *run_in ? run_in : "/run/melodee-stems") + "-songkit";
    proto.best = job.best;

    // Pieces as long as memory lets: 45 s, else 30, else 20.
    uint32_t piece = 0;
    const uint64_t free = memory_available();
    for (unsigned seconds : {45u, 30u, 20u}) {
        if (!free || stems_memory(seconds * rate, job.best) + headroom <= free) { piece = seconds * rate; break; }
    }
    if (!piece) return job.best ? "Not enough memory: try with BEST off" : "Not enough memory";
    const uint32_t step = piece - overlap;
    const unsigned pieces = unsigned(whole <= piece ? 1 : 1 + (whole - piece + step - 1) / step);

    // Free names: "<name>", else "<name> 2" ..., for the stems, the kit's folder and its bank.
    const std::string stems_dir = samples + "/Stems", kits_dir = samples + "/Song Kits", banks_dir = samples + "/Banks";
    fs::create_directories(stems_dir, error);
    fs::create_directories(kits_dir, error);
    fs::create_directories(banks_dir, error);
    std::string name;
    std::array<std::string, stem_count> stem_paths;
    for (unsigned n = 1; n < 1000 && name.empty(); ++n) {
        const std::string tried = job.name + (n > 1 ? " " + std::to_string(n) : std::string());
        bool free_name = !fs::exists(kits_dir + "/" + tried, error);
        for (unsigned s = 0; s < stem_count; ++s) {
            stem_paths[s] = stems_dir + "/" + tried + " " + stem_name(s) + ".wav";
            free_name = free_name && !fs::exists(stem_paths[s], error);
        }
        if (free_name) name = tried;
    }
    if (name.empty()) return "No free name";
    const std::string kit_dir = kits_dir + "/" + name;
    set([&](SongKitStatus& s) { s.name = name; s.phase = "stems"; s.pieces = pieces; s.fraction = 0.02f;
                                s.kit_folder = relative_to(kit_dir, job.card_top); });

    // ---- the stems, a piece at a time
    std::array<WavOut, stem_count> out;
    for (unsigned s = 0; s < stem_count; ++s)
        if (!out[s].open(stem_paths[s])) return "Could not write to the SD card";
    auto drop_stems = [&] {
        for (unsigned s = 0; s < stem_count; ++s) { out[s].close(); fs::remove(stem_paths[s], error); }
    };
    std::array<std::vector<float>, stem_count> tail_left, tail_right; // the last piece's overlap, to crossfade into
    std::vector<float> carry_left, carry_right;                      // the song's last `overlap` frames read
    const std::string piece_dir = stems_dir + "/.songkit-pieces"; // on the card, not in RAM: the program has that
    StemSeparator separator;
    const auto began = std::chrono::steady_clock::now();
    for (unsigned p = 0; p < pieces; ++p) {
        if (cancelled.load()) { drop_stems(); return "stopped"; }
        // The piece: what was carried over, then the song's next frames, converted to 44.1 kHz.
        const uint32_t want = piece - uint32_t(carry_left.size());
        const uint32_t own_want = uint32_t(std::ceil(double(want) * own_rate / rate));
        std::vector<float> l(own_want), r(own_want);
        const uint32_t got = reader.read(l.data(), r.data(), own_want);
        l.resize(got); r.resize(got);
        std::vector<float> fresh_l, fresh_r;
        if (own_rate == rate) { fresh_l = std::move(l); fresh_r = std::move(r); }
        else if (got) resample(l.data(), r.data(), got, own_rate, rate, fresh_l, fresh_r);
        StemsJob part = proto;
        part.left = carry_left; part.right = carry_right;
        part.left.insert(part.left.end(), fresh_l.begin(), fresh_l.end());
        part.right.insert(part.right.end(), fresh_r.begin(), fresh_r.end());
        const bool last = p + 1 == pieces || reader.ended() || got < own_want;
        const uint32_t frames = uint32_t(part.left.size());
        if (frames < rate / 2 && p > 0) break; // nothing worth a piece left: the last one's tail is written below
        if (frames > overlap) {
            carry_left.assign(part.left.end() - overlap, part.left.end());
            carry_right.assign(part.right.end() - overlap, part.right.end());
        }
        if (frames < stems_least_frames) { part.left.resize(stems_least_frames, 0.0f); part.right.resize(stems_least_frames, 0.0f); }
        fs::create_directories(piece_dir, error);
        for (unsigned s = 0; s < stem_count; ++s) part.paths[s] = piece_dir + "/" + std::string(stem_name(s)) + ".wav";
        if (!separator.start(std::move(part))) { drop_stems(); return "The stems program is busy"; }
        StemsResult result;
        while (!separator.take(result)) {
            if (cancelled.load()) separator.cancel();
            const auto progress = separator.progress();
            const double done = (p + progress.fraction) / pieces;
            const double spent = std::chrono::duration<double>(std::chrono::steady_clock::now() - began).count();
            set([&](SongKitStatus& s) {
                s.piece = p + 1;
                s.fraction = float(0.02 + 0.83 * done);
                s.seconds_left = done > 0.05 ? unsigned(spent / done * (1 - done)) + 10
                                             : (pieces - p) * stems_seconds(piece, job.best) + 10;
            });
            std::this_thread::sleep_for(std::chrono::milliseconds(200));
        }
        if (result.error == "stopped" || cancelled.load()) { drop_stems(); fs::remove_all(piece_dir, error); return "stopped"; }
        if (!result.error.empty()) { drop_stems(); fs::remove_all(piece_dir, error); return "Stems: " + result.error; }
        for (unsigned s = 0; s < stem_count; ++s) {
            SampleData stem;
            if (!read_wav(result.paths[s], stem, 120).empty()) { drop_stems(); return "Stems: a piece could not be read"; }
            fs::remove(result.paths[s], error);
            uint32_t n = std::min<uint32_t>(stem.frames, frames);
            stem.left.resize(n); stem.right.resize(n);
            // Its start crossfaded with the last piece's overlap.
            const uint32_t fade = std::min<uint32_t>(uint32_t(tail_left[s].size()), n);
            for (uint32_t k = 0; k < fade; ++k) {
                const float w = float(k + 1) / float(fade + 1);
                stem.left[k] = tail_left[s][k] * (1 - w) + stem.left[k] * w;
                stem.right[k] = tail_right[s][k] * (1 - w) + stem.right[k] * w;
            }
            // Its overlap kept for the next piece, unless it is the last.
            const uint32_t keep = last || n <= overlap + fade ? 0 : overlap;
            if (!out[s].write(stem.left.data(), stem.right.data(), n - keep)) { drop_stems(); return "Could not write to the SD card"; }
            tail_left[s].assign(stem.left.end() - keep, stem.left.end());
            tail_right[s].assign(stem.right.end() - keep, stem.right.end());
        }
        if (last) break;
    }
    for (unsigned s = 0; s < stem_count; ++s) { // a tail left when the song ended between pieces
        if (!tail_left[s].empty()) out[s].write(tail_left[s].data(), tail_right[s].data(), tail_left[s].size());
        if (!out[s].close()) { drop_stems(); return "Could not write to the SD card"; }
    }
    fs::remove_all(piece_dir, error);
    std::array<std::string, stem_count> stems_rel;
    for (unsigned s = 0; s < stem_count; ++s) stems_rel[s] = relative_to(stem_paths[s], job.card_top);
    set([&](SongKitStatus& s) { s.stems = stems_rel; s.phase = "kit"; s.fraction = 0.86f; s.seconds_left = 10; });

    std::array<uint32_t, stem_count> stem_frames;
    for (unsigned s = 0; s < stem_count; ++s) stem_frames[s] = out[s].frames();
    return make_kit(job, name, stem_paths, stem_frames, kit_dir, banks_dir);
}

// The kit and the bank, from the four stems' files (separated here, or sent by the page: start_kit()).
std::string SongKit::make_kit(const Job& job, const std::string& name, const std::array<std::string, 4>& stem_paths,
                              const std::array<uint32_t, 4>& stem_frames, const std::string& kit_dir, const std::string& banks_dir) {
    std::error_code error;
    // ---- the kit, from the drum stem's hits
    SampleData drums;
    std::vector<Candidate> hits;
    unsigned bpm = 0;
    if (auto failed = drum_hits(stem_paths[0], cancelled, drums, hits, bpm); !failed.empty()) return failed;

    // Pads 1-16 (bank A): what goes where, and the word each is named by.
    struct Slot { HitKind kind; const char* word; Candidate* hit = nullptr; };
    std::array<Slot, 16> slots {{
        {HitKind::Kick, "KICK"}, {HitKind::Kick, "KICK"}, {HitKind::Snare, "SNARE"}, {HitKind::Snare, "SNARE"},
        {HitKind::Hat, "HAT"}, {HitKind::Hat, "HAT"}, {HitKind::Cymbal, "OPEN HAT"}, {HitKind::Snare, "SNARE"},
        {HitKind::Perc, "PERC"}, {HitKind::Perc, "PERC"}, {HitKind::Perc, "PERC"}, {HitKind::Perc, "PERC"},
        {HitKind::Perc, "PERC"}, {HitKind::Perc, "PERC"}, {HitKind::Perc, "PERC"}, {HitKind::Perc, "PERC"},
    }};
    auto fill = [&](HitKind kind, std::initializer_list<unsigned> pads) {
        auto chosen = pick(hits, kind, unsigned(pads.size()));
        size_t i = 0;
        for (unsigned pad : pads) if (i < chosen.size()) slots[pad].hit = chosen[i++];
    };
    fill(HitKind::Kick, {0, 1});
    fill(HitKind::Snare, {2, 3, 7});
    fill(HitKind::Hat, {4, 5});
    fill(HitKind::Cymbal, {6});
    if (!slots[6].hit) fill(HitKind::Hat, {6}); // no cymbal: a third hat
    fill(HitKind::Perc, {8, 9, 10, 11, 12, 13, 14, 15});
    // Pads left empty: the next best hits of any kind, named by theirs, only those unlike every sound already on a
    // pad (a song with few drums leaves pads empty rather than eight copies of its snare).
    static const char* const kind_words[] = {"KICK", "SNARE", "HAT", "CYMBAL", "PERC"};
    auto unlike_all = [&](const Candidate& c) {
        for (const auto& slot : slots) if (slot.hit && distance(slot.hit->sound, c.sound) <= 14) return false;
        return true;
    };
    for (auto& slot : slots) {
        if (slot.hit) continue;
        Candidate* best = nullptr;
        for (auto& c : hits) if (!c.used && unlike_all(c) && (!best || c.score > best->score)) best = &c;
        if (!best) break;
        best->used = true;
        slot.hit = best;
        slot.word = kind_words[int(best->kind)];
    }

    // The one shots: from just before the hit to the next hit, or its ring and a little more (1.5 s at most, a
    // cymbal 2.5 s), faded out, peaks at -1 dB.
    fs::create_directories(kit_dir, error);
    BankSet bank_set;
    const std::string bank_name = bpm ? name + " " + std::to_string(bpm) + " BPM" : name;
    copy_text(bank_set.name, sizeof bank_set.name, bank_name);
    BankFile kit, stems_bank;
    copy_text(kit.name, sizeof kit.name, "KIT");
    copy_text(stems_bank.name, sizeof stems_bank.name, "STEMS");
    std::vector<std::string> pads_rel(16);
    std::array<std::string, 16> words; // each pad's word (KICK, SNARE ...), for bank C
    std::map<std::string, unsigned> numbered; // KICK 1, KICK 2 ...
    for (unsigned pad = 0; pad < 16; ++pad) {
        auto& slot = slots[pad];
        if (!slot.hit) continue;
        const Candidate& c = *slot.hit;
        const uint32_t start = c.frame > 44 ? c.frame - 44 : 0;
        const bool cymbal = c.kind == HitKind::Cymbal;
        uint32_t length = std::min<uint32_t>(c.gap > 22 ? c.gap - 22 + (c.frame - start) : c.gap, uint32_t(c.sound.ring) * 441 + rate / 10);
        length = std::clamp<uint32_t>(length, rate * 6 / 100, cymbal ? rate * 5 / 2 : rate * 3 / 2);
        length = std::min<uint32_t>(length, drums.frames - start);
        if (length < 64) continue;
        std::vector<float> l(drums.left.begin() + start, drums.left.begin() + start + length);
        std::vector<float> r(drums.right.begin() + start, drums.right.begin() + start + length);
        float peak = 0;
        for (uint32_t n = 0; n < length; ++n) peak = std::max({peak, std::fabs(l[n]), std::fabs(r[n])});
        const float gain = peak > 1e-5f ? 0.891f / peak : 1.0f;
        const uint32_t fade_in = std::min<uint32_t>(22, length / 4), fade_out = std::min<uint32_t>(rate / 50, length / 3);
        for (uint32_t n = 0; n < length; ++n) {
            float w = gain;
            if (n < fade_in) w *= float(n) / fade_in;
            if (n >= length - fade_out) w *= float(length - n) / fade_out;
            l[n] *= w; r[n] *= w;
        }
        const std::string word = slot.word;
        words[pad] = word;
        const std::string label = word + " " + std::to_string(++numbered[word]);
        const std::string path = kit_dir + "/" + name + " " + label + ".wav";
        WavOut shot;
        if (!shot.open(path) || !shot.write(l.data(), r.data(), length) || !shot.close()) return "Could not write to the SD card";
        pads_rel[pad] = relative_to(path, job.card_top);
        auto& ref = kit.samples[pad];
        copy_text(ref.path, sizeof ref.path, path);
        copy_text(ref.name, sizeof ref.name, label);
        ref.frames = length;
        auto& sound = kit.pads[pad];
        sound = PadSound {};
        sound.sample = uint16_t(pad);
        sound.play = PadPlay::OneShot;
        // Perfect'OS: as loud as it is in the song (the file is at -1 dB, the pad's gain takes that back), not at full level
        sound.gain = int16_t(std::clamp(std::lround(-2000.0 * std::log10(double(gain))), -2000L, 0L)); // a bank file keeps -20 dB at most
        if (slot.kind == HitKind::Hat || slot.kind == HitKind::Cymbal) sound.group = 1; // the open hat stops when a closed one hits
    }
    for (unsigned s = 0; s < stem_count; ++s) { // bank B: the four stems
        auto& ref = stems_bank.samples[s];
        copy_text(ref.path, sizeof ref.path, stem_paths[s]);
        copy_text(ref.name, sizeof ref.name, stem_name(s));
        ref.frames = stem_frames[s];
        auto& sound = stems_bank.pads[s];
        sound = PadSound {};
        sound.sample = uint16_t(s);
        sound.play = PadPlay::OneShot;
        sound.mono = true;
        sound.own_tempo = uint16_t(bpm * 10);
    }
    bank_set.banks.push_back({0, kit});
    bank_set.banks.push_back({1, stems_bank});

    // ---- bank A: the kit laid out as MPC players are used to (kick 1, snare 2, hi-hat 3: drum_layout), the Beat-Train
    // song's MPC layout; bank G the same sounds as Beat-Train lays them (kick 5), its other layout (beattrain.js); bank
    // C keeps the kit in the order it was sorted (kicks on 1 and 2 ...).
    std::optional<BankFile> beattrain_bank;
    BeatTrainVoices voices {}; // the Beat-Train page's pad sounds: bank A's pads 1, 2, 3, 4, 5 and 8
    {
        std::array<int, 16> from {};
        BankFile mpc = drum_layout(kit, words, false, from);
        if (from[0] >= 0 || from[1] >= 0) {
            std::array<int, 16> bt_from {};
            beattrain_bank = drum_layout(kit, words, true, bt_from);
            copy_text(kit.name, sizeof kit.name, "MPC ORDER");
            bank_set.banks[0].bank = mpc;
            bank_set.banks.push_back({2, kit});
            std::vector<std::string> shown(16);
            for (unsigned pad = 0; pad < 16; ++pad) if (from[pad] >= 0) shown[pad] = pads_rel[unsigned(from[pad])];
            pads_rel = shown; // the page shows bank A
            static const unsigned voice_pads[] = {0, 1, 2, 3, 4, 7};
            for (unsigned v = 0; v < 6; ++v) {
                const int pad = from[voice_pads[v]];
                if (pad < 0) continue;
                voices[v].path = kit.samples[kit.pads[unsigned(pad)].sample].path;
                voices[v].gain = kit.pads[unsigned(pad)].gain;
            }
        }
    }
    // ---- banks D, E, F: 16 chops of the bass, music and vocals stems, each pad a part of the stem's file (its start
    // and end): bars on the drums' grid (the first kick on a bar's start), else half bars or beats where the song is
    // short, the silent ones left out, the rest spread over the song in its order. A silent stem has no bank.
    {
        const Candidate* first_kick = nullptr;
        for (const auto& h : hits) if (h.kind == HitKind::Kick) { first_kick = &h; break; }
        const uint32_t beat = bpm ? uint32_t(60.0 * rate / bpm) : 0, bar = beat * 4;
        const uint32_t origin = bar && first_kick ? first_kick->frame % bar : 0;
        static const char* const chop_names[] = {"", "BASS", "MUSIC", "VOCALS"};
        uint8_t into = 3;
        for (unsigned s = 1; s < stem_count && s < 4; ++s) {
            if (cancelled.load()) return "stopped";
            SampleData stem;
            if (!read_wav(stem_paths[s], stem, most_seconds + 10).empty() || stem.frames < rate) continue;
            auto energy = [&](uint32_t from, uint32_t to) {
                double sum = 0;
                for (uint32_t n = from; n < to; n += 4) sum += double(stem.left[n]) * stem.left[n] + double(stem.right[n]) * stem.right[n];
                return sum / std::max<uint32_t>(1, (to - from) / 4);
            };
            std::vector<std::pair<uint32_t, uint32_t>> best;
            const std::vector<uint32_t> lengths = bar ? std::vector<uint32_t>{bar, bar / 2, beat}
                                                      : std::vector<uint32_t>{std::max<uint32_t>(rate / 4, stem.frames / 16)};
            for (uint32_t length : lengths) {
                if (length < rate / 8) continue;
                std::vector<std::pair<uint32_t, uint32_t>> spans;
                std::vector<double> loud;
                for (uint32_t at = origin; at + length <= stem.frames; at += length) {
                    spans.push_back({at, at + length});
                    loud.push_back(energy(at, at + length));
                }
                if (spans.empty()) continue;
                const double top = *std::max_element(loud.begin(), loud.end());
                std::vector<std::pair<uint32_t, uint32_t>> heard;
                for (size_t k = 0; k < spans.size(); ++k) if (loud[k] > 1e-5 && loud[k] > top * 0.02) heard.push_back(spans[k]); // -50 dB
                if (heard.size() > best.size()) best = heard;
                if (best.size() >= 16) break;
            }
            if (best.size() < 4) continue; // a stem near silent: no bank
            BankFile chops;
            copy_text(chops.name, sizeof chops.name, chop_names[s]);
            auto& ref = chops.samples[0];
            copy_text(ref.path, sizeof ref.path, stem_paths[s]);
            copy_text(ref.name, sizeof ref.name, chop_names[s]);
            ref.frames = stem_frames[s];
            const size_t count = std::min<size_t>(16, best.size());
            for (size_t pad = 0; pad < count; ++pad) {
                const auto& span = best[pad * best.size() / count];
                auto& sound = chops.pads[pad];
                sound = PadSound {};
                sound.sample = 0;
                sound.start = span.first;
                sound.end = span.second;
                sound.play = PadPlay::OneShot;
                sound.mono = true;
                sound.own_tempo = uint16_t(bpm * 10);
            }
            bank_set.banks.push_back({into++, chops});
        }
    }
    if (beattrain_bank) bank_set.banks.push_back({6, *beattrain_bank});
    std::string bank_path;
    for (unsigned n = 1; n < 1000 && bank_path.empty(); ++n) {
        const std::string tried = banks_dir + "/" + bank_name + (n > 1 ? " " + std::to_string(n) : std::string()) + ".mldb";
        if (!fs::exists(tried, error)) bank_path = tried;
    }
    if (bank_path.empty()) return "No free name for the bank";
    {
        const auto bytes = save_banks(bank_set);
        std::ofstream file(bank_path, std::ios::binary | std::ios::trunc);
        file.write(reinterpret_cast<const char*>(bytes.data()), std::streamsize(bytes.size()));
        if (!file) return "Could not write the bank";
    }
    set([&](SongKitStatus& s) { s.pads = pads_rel; s.bpm = bpm; s.bank = fs::path(bank_path).stem().string(); });
    // ---- the Beat-Train song (a kit without it is still a kit)
    const std::string song = beattrain_folder(job.card_top, name);
    if (!song.empty() && write_beattrain(song, name, hits, bpm, stem_paths, kit_dir, voices[0].path.empty() && voices[1].path.empty() ? nullptr : &voices).empty()) {
        write_cover(job.source, song); // Perfect'OS: the song file's cover as the song's vignette, when it has one
        set([&](SongKitStatus& s) { s.beattrain = relative_to(song, job.card_top); });
    }
    return {};
}

// A Song to Kit bank file made before the MPC layout (bank A Beat-Train's): bank A laid out the MPC's way, Beat-Train's
// as bank G, from bank C (the kit as sorted, its pads named KICK 1, SNARE 2 ...). The demo kit (tools/make_release.py).
std::string SongKit::relayout(const std::string& bank_path) {
    std::vector<uint8_t> data;
    { std::ifstream in(bank_path, std::ios::binary); data.assign(std::istreambuf_iterator<char>(in), std::istreambuf_iterator<char>()); }
    BankSet set;
    if (!load_banks(data, set)) return "not a bank file";
    auto bank = [&](uint8_t letter) -> BankSet::Entry* { for (auto& e : set.banks) if (e.from == letter) return &e; return nullptr; };
    BankSet::Entry* sorted = bank(2);
    if (!sorted || !bank(0)) return "no bank C to lay out";
    std::array<std::string, 16> words;
    for (unsigned pad = 0; pad < 16; ++pad) {
        const auto& sound = sorted->bank.pads[pad];
        if (sound.sample == no_sample) continue;
        std::string name = sorted->bank.samples[sound.sample].name;
        const auto space = name.rfind(' ');
        if (space != std::string::npos && space + 1 < name.size() && std::isdigit(static_cast<unsigned char>(name[space + 1]))) name.resize(space);
        words[pad] = name;
    }
    std::array<int, 16> from {};
    bank(0)->bank = drum_layout(sorted->bank, words, false, from);
    BankFile beattrain = drum_layout(sorted->bank, words, true, from);
    if (BankSet::Entry* g = bank(6)) g->bank = beattrain;
    else set.banks.push_back({6, beattrain});
    const auto out = save_banks(set);
    std::ofstream file(bank_path, std::ios::binary | std::ios::trunc);
    file.write(reinterpret_cast<const char*>(out.data()), std::streamsize(out.size()));
    return file ? std::string() : "could not write the bank";
}

std::string SongKit::hits_text(const std::string& drum_stem) {
    std::atomic<bool> never {false};
    SampleData drums;
    std::vector<Candidate> hits;
    unsigned bpm = 0;
    if (auto failed = drum_hits(drum_stem, never, drums, hits, bpm); !failed.empty()) return failed + "\n";
    static const char* const kinds[] = {"KICK", "SNARE", "HAT", "CYMBAL", "PERC"};
    std::string out = "bpm " + std::to_string(bpm) + "\n";
    char line[128];
    for (const auto& h : hits) {
        std::snprintf(line, sizeof line, "%7.2f %-6s low %3d mid %3d high %3d ring %3d\n", double(h.frame) / rate, kinds[int(h.kind)],
                      h.sound.low, h.sound.mid, h.sound.high, h.sound.ring);
        out += line;
    }
    return out;
}

std::string SongKit::zip_folder(const std::string& folder, const std::string& zip_path) {
    std::error_code error;
    std::vector<fs::path> files;
    for (const auto& entry : fs::directory_iterator(folder, error)) {
        std::string ext = entry.path().extension().string();
        for (auto& ch : ext) ch = char(std::tolower(static_cast<unsigned char>(ch)));
        if (entry.is_regular_file(error) && ext == ".wav") files.push_back(entry.path());
    }
    if (files.empty()) return "No sounds in the kit";
    std::sort(files.begin(), files.end());
    std::ofstream zip(zip_path, std::ios::binary | std::ios::trunc);
    if (!zip) return "Could not write the zip";
    auto u16 = [&](std::string& b, uint16_t v) { b += char(v & 255); b += char(v >> 8); };
    auto u32 = [&](std::string& b, uint32_t v) { for (int i = 0; i < 4; ++i) b += char((v >> (8 * i)) & 255); };
    std::string central;
    uint32_t at = 0;
    const std::string top = fs::path(folder).filename().string();
    for (const auto& path : files) {
        std::ifstream in(path, std::ios::binary);
        std::vector<char> bytes((std::istreambuf_iterator<char>(in)), std::istreambuf_iterator<char>());
        const std::string name = top + "/" + path.filename().string();
        const uint32_t crc = crc32_of(bytes), size = uint32_t(bytes.size());
        std::string local = "PK\x03\x04";
        u16(local, 20); u16(local, 0x0800); u16(local, 0); u16(local, 0); u16(local, 0x21); // UTF-8 names, stored, 1980-01-01
        u32(local, crc); u32(local, size); u32(local, size); u16(local, uint16_t(name.size())); u16(local, 0);
        local += name;
        zip.write(local.data(), std::streamsize(local.size()));
        zip.write(bytes.data(), std::streamsize(bytes.size()));
        std::string entry = "PK\x01\x02";
        u16(entry, 20); u16(entry, 20); u16(entry, 0x0800); u16(entry, 0); u16(entry, 0); u16(entry, 0x21);
        u32(entry, crc); u32(entry, size); u32(entry, size); u16(entry, uint16_t(name.size()));
        u16(entry, 0); u16(entry, 0); u16(entry, 0); u16(entry, 0); u32(entry, 0); u32(entry, at);
        entry += name;
        central += entry;
        at += uint32_t(local.size()) + size;
    }
    std::string end = "PK\x05\x06";
    u16(end, 0); u16(end, 0); u16(end, uint16_t(files.size())); u16(end, uint16_t(files.size()));
    u32(end, uint32_t(central.size())); u32(end, at); u16(end, 0);
    zip.write(central.data(), std::streamsize(central.size()));
    zip.write(end.data(), std::streamsize(end.size()));
    return zip ? std::string() : "Could not write the zip";
}

std::string SongKit::recut(const std::string& source, uint32_t from, uint32_t length, const std::string& target) {
    if (length < 64 || length > rate * 10) return "A kit sound is 64 frames to 10 s long";
    SampleData data;
    if (auto failed = read_wav(source, data, (from + length) / rate + 2); !failed.empty()) return "The source could not be read";
    if (from >= data.frames) return "Past the source's end";
    length = std::min<uint32_t>(length, data.frames - from);
    if (length < 64) return "Too short";
    std::vector<float> l(data.left.begin() + from, data.left.begin() + from + length);
    std::vector<float> r(data.right.begin() + from, data.right.begin() + from + length);
    float peak = 0;
    for (uint32_t n = 0; n < length; ++n) peak = std::max({peak, std::fabs(l[n]), std::fabs(r[n])});
    const float gain = peak > 1e-5f ? 0.891f / peak : 1.0f;
    const uint32_t fade_in = std::min<uint32_t>(22, length / 4), fade_out = std::min<uint32_t>(rate / 50, length / 3);
    for (uint32_t n = 0; n < length; ++n) {
        float w = gain;
        if (n < fade_in) w *= float(n) / fade_in;
        if (n >= length - fade_out) w *= float(length - n) / fade_out;
        l[n] *= w; r[n] *= w;
    }
    const std::string temp = (fs::path(target).parent_path() / ".songkit-recut.part").string();
    WavOut shot;
    if (!shot.open(temp) || !shot.write(l.data(), r.data(), length) || !shot.close()) return "Could not write to the SD card";
    std::error_code error;
    fs::rename(temp, target, error);
    if (error) { fs::remove(temp, error); return "Could not write to the SD card"; }
    return {};
}

std::vector<std::string> SongKit::kit_files(const std::string& card_top, const std::string& name) {
    std::vector<std::string> found;
    if (name.empty() || name.find('/') != std::string::npos || name.find("..") != std::string::npos || name[0] == '.') return found;
    const std::string samples = samples_folder(card_top);
    std::error_code error;
    const std::string kit = samples + "/Song Kits/" + name;
    if (fs::is_directory(kit, error)) found.push_back(kit);
    // "<name>", then " <n> BPM" and/or " <n>" (a second bank of the same name)
    auto ours = [&](const std::string& stem) {
        if (stem.rfind(name, 0) != 0) return false;
        std::string rest = stem.substr(name.size());
        auto number = [&](std::string& text) {
            if (text.size() < 2 || text[0] != ' ' || !std::isdigit(static_cast<unsigned char>(text[1]))) return false;
            size_t n = 1;
            while (n < text.size() && std::isdigit(static_cast<unsigned char>(text[n]))) ++n;
            text = text.substr(n);
            return true;
        };
        if (rest.empty()) return true;
        std::string tried = rest;
        if (number(tried) && tried.rfind(" BPM", 0) == 0) rest = tried.substr(4);
        return rest.empty() || (number(rest) && rest.empty());
    };
    for (const auto& entry : fs::directory_iterator(samples + "/Banks", error)) {
        const auto path = entry.path();
        if (path.extension() == ".mldb" && entry.is_regular_file(error) && ours(path.stem().string())) found.push_back(path.string());
    }
    const std::string song = card_top + "/BeatTrain/Songs/" + name;
    if (fs::is_directory(song, error) && made_here(song)) found.push_back(song);
    for (unsigned s = 0; s < stem_count; ++s) {
        for (const char* type : {".wav", ".ogg"}) { // .ogg: the demo song's (tools/make_release.py)
            const std::string stem = samples + "/Stems/" + name + " " + stem_name(s) + type;
            if (fs::is_regular_file(stem, error)) found.push_back(stem);
        }
    }
    return found;
}

} // namespace melodee
