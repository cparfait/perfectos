// SPDX-License-Identifier: AGPL-3.0-only
#include "melodee/ui/cover_art.h"
#include <juce_core/juce_core.h>
#include <atomic>
#include <condition_variable>
#include <deque>
#include <filesystem>
#include <map>
#include <memory>
#include <mutex>
#include <thread>

namespace melodee::cover {
namespace {
namespace fs = std::filesystem;

struct Entry {
    bool read = false;            // looked at
    std::shared_ptr<const Art> art; // none: the folder has no cover
};

// The reader's state, made once and never destroyed: the reader waits on `asked` while the app exits, and a
// condition variable destroyed under a waiter hangs the exit (glibc).
struct State {
    std::mutex lock;
    std::condition_variable asked;
    std::map<std::string, Entry> entries; // under `lock`; kept small (below)
    std::deque<std::string> queue;        // under `lock`
};
State& state() { static State* s = new State; return *s; }
std::atomic<bool> at_once {false};
constexpr size_t kept = 96;           // folders remembered; the oldest read go first

// The folder's Expansion.xml, its picture scaled down; nullptr when it has none.
std::shared_ptr<const Art> read_folder(const std::string& folder) {
    std::error_code error;
    const fs::path xml = fs::path(folder) / "Expansion.xml";
    if (!fs::is_regular_file(xml, error)) return nullptr;
    auto art = std::make_shared<Art>();
    juce::File picture;
    if (auto doc = juce::XmlDocument::parse(juce::File(juce::String(xml.string())))) {
        art->title = doc->getChildElementAllSubText("title", {}).trim();
        art->maker = doc->getChildElementAllSubText("manufacturer", {}).trim();
        art->type = doc->getChildElementAllSubText("type", {}).trim().toUpperCase();
        const juce::String img = doc->getChildElementAllSubText("img", {}).trim();
        if (img.isNotEmpty() && !img.contains("..") && !img.containsChar('/'))
            picture = juce::File(juce::String(folder)).getChildFile(img);
    }
    if (art->title.isEmpty()) art->title = juce::String(fs::path(folder).filename().string());
    if (!picture.existsAsFile()) { // no <img>: the folder's first picture
        for (const auto& item : fs::directory_iterator(folder, error)) {
            const auto ext = juce::String(item.path().extension().string()).toLowerCase();
            const auto name = item.path().filename().string();
            if (!name.empty() && name[0] != '.' && (ext == ".jpg" || ext == ".jpeg" || ext == ".png")) {
                picture = juce::File(juce::String(item.path().string()));
                break;
            }
        }
    }
    if (picture.existsAsFile() && picture.getSize() < 8 * 1024 * 1024) {
        juce::Image full = juce::ImageFileFormat::loadFrom(picture);
        if (full.isValid()) {
            const float scale = std::min(1.0f, float(side) / float(std::max(full.getWidth(), full.getHeight())));
            const int w = std::max(1, juce::roundToInt(full.getWidth() * scale)), h = std::max(1, juce::roundToInt(full.getHeight() * scale));
            art->picture = full.rescaled(w, h, juce::Graphics::highResamplingQuality);
        }
    }
    return art;
}

void store(const std::string& folder, std::shared_ptr<const Art> art) {
    std::lock_guard<std::mutex> held(state().lock);
    auto& e = state().entries[folder];
    e.read = true;
    e.art = std::move(art);
    while (state().entries.size() > kept) { // the map is small: drop any read entry but this one
        auto it = state().entries.begin();
        while (it != state().entries.end() && (it->first == folder || !it->second.read)) ++it;
        if (it == state().entries.end()) break;
        state().entries.erase(it);
    }
}

void reader() {
    for (;;) {
        std::string folder;
        {
            std::unique_lock<std::mutex> held(state().lock);
            state().asked.wait(held, [] { return !state().queue.empty(); });
            folder = state().queue.front();
            state().queue.pop_front();
        }
        store(folder, read_folder(folder));
    }
}

void start_reader() {
    static std::once_flag once;
    std::call_once(once, [] { std::thread(reader).detach(); });
}
} // namespace

void read_at_once(bool yes) { at_once.store(yes); }

std::shared_ptr<const Art> find(const std::string& folder) {
    if (folder.empty() || folder[0] != '/') return nullptr;
    if (at_once.load()) {
        {
            std::lock_guard<std::mutex> held(state().lock);
            auto it = state().entries.find(folder);
            if (it != state().entries.end() && it->second.read) return it->second.art;
        }
        store(folder, read_folder(folder));
    }
    std::lock_guard<std::mutex> held(state().lock);
    auto it = state().entries.find(folder);
    if (it != state().entries.end()) return it->second.read ? it->second.art : nullptr;
    state().entries[folder]; // asked: read once
    state().queue.push_back(folder);
    start_reader();
    state().asked.notify_one();
    return nullptr;
}

} // namespace melodee::cover
