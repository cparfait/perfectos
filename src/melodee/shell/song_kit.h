// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: a song made into stems and a drum kit, from the web page (songkit.html, web_app.cpp /songkit).
//
// A song file on the card (MP3, WAV, FLAC, Ogg or AIFF, at most ten minutes) is separated into its four stems by the
// stems program (shell/stems.h) a piece at a time: 45 s pieces, 2 s overlap crossfaded, so a whole song fits in
// the memory a 45 s STEMS job takes. The stems go to Samples/Stems/<name> DRUMS.wav, BASS, MUSIC and VOCALS (24-bit).
// Then the DRUMS stem's hits are found (engine/onsets.h, as Chop's Auto reads them), sorted by their sound (low, mid
// and high bands, how long they ring) into kicks, snares, hats, cymbals and other hits, and the cleanest of each
// cut into one shots in Samples/Song Kits/<name>/. A bank file is saved in Samples/Banks, "<name> <tempo> BPM": bank
// A the drum kit (kicks on pads 1-2, snares 3-4 and 8, hats 5-7 in one mute group, other hits 9-16), bank B the four
// stems on pads 1-4. LOAD KIT (or the browser's Banks) loads it like any saved bank; the tempo in its name sets the
// project's. One job at a time, on a thread of its own.
#pragma once
#include <array>
#include <atomic>
#include <cstdint>
#include <functional>
#include <mutex>
#include <string>
#include <thread>
#include <vector>

namespace melodee {

struct SongKitStatus {
    bool busy = false;
    std::string phase;          // "read", "stems", "kit", "done", "" before any job
    float fraction = 0;         // 0..1 of the whole job
    unsigned piece = 0, pieces = 0;
    unsigned seconds_left = 0;
    std::string error;          // empty: fine; "stopped": cancelled
    std::string name;           // the files' name
    std::string bank;           // the bank file's name (no .mldb)
    unsigned bpm = 0;
    std::string kit_folder;     // card-relative: PerfectOS/Samples/Song Kits/<name>
    std::vector<std::string> pads;            // the one shots, card-relative, pad 1 first ("" an empty pad)
    std::array<std::string, 4> stems;         // card-relative
    std::string beattrain;      // card-relative: BeatTrain/Songs/<name>, the song to play on the Beat-Train page
};

class SongKit {
public:
    SongKit() = default;
    ~SongKit();
    SongKit(const SongKit&) = delete;
    SongKit& operator=(const SongKit&) = delete;

    // `source`: the song's file; `card_top`: the card's top folder; `name`: what to call it (empty: the file's name).
    bool start(const std::string& source, const std::string& card_top, const std::string& name, bool best, std::string& why);
    // The kit and bank alone, from four stems already on the card (DRUMS, BASS, MUSIC, VOCALS): the page separates
    // the song on the computer (stems-engine.js) and sends them.
    bool start_kit(const std::array<std::string, 4>& stems, const std::string& card_top, const std::string& name, std::string& why);
    // A Beat-Train song for a kit made before (its four stems in Samples/Stems, by the kit's name).
    bool start_chart(const std::string& card_top, const std::string& name, std::string& why);
    void cancel() { cancelled.store(true); }
    SongKitStatus status() const;
    bool busy() const { return running.load(); }
    bool take_finished() { return finished.exchange(false); } // once a job ends with files written: the browser looks again

    // The WAV files in `folder` stored (not compressed) in a zip at `zip_path`. Empty: written; else why not.
    static std::string zip_folder(const std::string& folder, const std::string& zip_path);
    // A kit sound cut again by hand (the page's editor): `length` frames of `source` (the drum stem, or the sound
    // itself) from frame `from`, peaks at -1 dB and faded as the kit's sounds, written over `target`. Empty: done.
    static std::string recut(const std::string& source, uint32_t from, uint32_t length, const std::string& target);
    // A kit's files, by its name: its sounds' folder (Samples/Song Kits/<name>), its bank files (Samples/Banks,
    // "<name>", "<name> 91 BPM", "<name> 91 BPM 2"...) and its four stems (Samples/Stems/<name> DRUMS.wav...).
    static std::vector<std::string> kit_files(const std::string& card_top, const std::string& name);
    // A drum stem's hits as the kit reads them, a line each (seconds, kind, low, mid, high, ring), for tuning
    static std::string hits_text(const std::string& drum_stem);
    // Perfect'OS: an older kit's bank file with bank A laid out the MPC's way and Beat-Train's as bank G ("" or why not).
    static std::string relayout(const std::string& bank_path);

private:
    struct Job { std::string source, card_top, name; bool best = false; std::array<std::string, 4> given; bool chart_only = false; };
    bool begin(const Job& job);
    void run(Job job);
    std::string work(const Job& job);
    std::string make_kit(const Job& job, const std::string& name, const std::array<std::string, 4>& stem_paths,
                         const std::array<uint32_t, 4>& stem_frames, const std::string& kit_dir, const std::string& banks_dir);
    void set(const std::function<void(SongKitStatus&)>& change);
    std::thread worker;
    std::atomic<bool> running {false}, cancelled {false}, finished {false};
    mutable std::mutex lock;
    SongKitStatus state; // under `lock`
};

} // namespace melodee
