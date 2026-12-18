// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
#include "melodee/ui/words.h"
#include "melodee/model/project.h"
#include <algorithm>
#include <string_view>
#include <unordered_map>
#include <unordered_set>

namespace melodee::ui {
extern const WordTable french_words; // ui/words_fr.cpp

WordTable words_of(unsigned language) { return language == 1 ? french_words : WordTable {nullptr, 0}; }

namespace {
struct Table {
    std::unordered_map<std::string, std::string> exact, capitals; // capitals: the same in capitals
    std::vector<std::pair<std::string, std::string>> before, after; // "Saved *", "* pads": the part that stays the same
};
struct State {
    unsigned language = 0, own = 0;
    Table table;
    std::unordered_set<std::string> names;
    std::unordered_map<std::string, juce::String> known; // what was asked already
    std::vector<std::string>* out = nullptr;
    std::unordered_set<std::string> seen;
};
State& state() { static State s; return s; }

juce::String utf8(const std::string& s) { return juce::String::fromUTF8(s.data(), int(s.size())); }
std::string upper(const std::string& s) { return utf8(s).toUpperCase().toStdString(); }
bool digit(char c) { return c >= '0' && c <= '9'; }

// "3 OF 12" as "# OF #", its numbers apart ("1.5" and "-6" are one number each).
std::string without_numbers(const std::string& s, std::vector<std::string>& numbers) {
    std::string out;
    for (size_t i = 0; i < s.size();) {
        if (!digit(s[i])) { out += s[i++]; continue; }
        size_t j = i;
        while (j < s.size() && (digit(s[j]) || (s[j] == '.' && j + 1 < s.size() && digit(s[j + 1])))) ++j;
        numbers.push_back(s.substr(i, j - i));
        out += '#';
        i = j;
    }
    return out;
}
std::string with_numbers(const std::string& s, const std::vector<std::string>& numbers) {
    std::string out;
    size_t n = 0;
    for (char c : s) { if (c == '#' && n < numbers.size()) out += numbers[n++]; else out += c; }
    return out;
}

const std::string* find(const std::string& key) {
    const auto& t = state().table;
    if (auto at = t.exact.find(key); at != t.exact.end()) return &at->second;
    if (auto at = t.capitals.find(key); at != t.capitals.end()) return &at->second;
    return nullptr;
}

bool look_up(const std::string& s, std::string& out) {
    if (const auto* w = find(s)) { out = *w; return true; }
    std::vector<std::string> numbers;
    const auto bare = without_numbers(s, numbers);
    if (!numbers.empty()) if (const auto* w = find(bare)) { out = with_numbers(*w, numbers); return true; }
    const auto& t = state().table;
    for (const auto& [head, word] : t.before) // a name after it, the longest head first: left as it is
        if (s.size() > head.size() && s.compare(0, head.size(), head) == 0) { out = word + s.substr(head.size()); return true; }
    for (const auto& [tail, word] : t.after)
        if (s.size() > tail.size() && s.compare(s.size() - tail.size(), tail.size(), tail) == 0) { out = s.substr(0, s.size() - tail.size()) + word; return true; }
    return false;
}
} // namespace

void use_words(unsigned language, std::vector<std::string> names) {
    auto& s = state();
    std::unordered_set<std::string> now(std::make_move_iterator(names.begin()), std::make_move_iterator(names.end()));
    now.erase("");
    if (language == s.language && now == s.names) return;
    s.names = std::move(now);
    s.known.clear();
    if (language == s.language) return;
    s.language = language;
    s.table = {};
    const auto words = words_of(language);
    for (size_t n = 0; n < words.count; ++n) {
        const std::string english = words.words[n].english, word = words.words[n].word;
        if (english.size() > 1 && english.back() == '*') s.table.before.emplace_back(english.substr(0, english.size() - 1), word.substr(0, word.size() - 1));
        else if (english.size() > 1 && english.front() == '*') s.table.after.emplace_back(english.substr(1), word.substr(1));
        else {
            s.table.exact.emplace(english, word);
            s.table.capitals.emplace(upper(english), upper(word));
        }
    }
    auto longest = [](const auto& a, const auto& b) { return a.first.size() > b.first.size(); };
    std::stable_sort(s.table.before.begin(), s.table.before.end(), longest);
    std::stable_sort(s.table.after.begin(), s.table.after.end(), longest);
}

// A track's name is the user's only when it was given (Track::named); else it is its sound's.
std::vector<std::string> names_in(const Project& project) {
    std::vector<std::string> names {project.name};
    for (const auto& track : project.tracks) if (track.used()) names.emplace_back(track.name);
    return names;
}

juce::String in_words(const juce::String& english) {
    auto& s = state();
    if (s.own) return english;
    if (!s.out && (!s.language || s.table.exact.empty())) return english;
    const auto key = english.toStdString();
    if (key.size() < 2) return english;
    if (s.out && s.seen.insert(key).second) s.out->push_back(key);
    if (!s.language) return english;
    if (auto at = s.known.find(key); at != s.known.end()) return at->second;
    std::string word;
    const auto out = !s.names.count(key) && look_up(key, word) ? utf8(word) : english;
    if (s.known.size() > 4000) s.known.clear(); // meters and times: never grown without end
    s.known.emplace(key, out);
    return out;
}

OwnWords::OwnWords() { ++state().own; }
OwnWords::~OwnWords() { --state().own; }

void collect_words(std::vector<std::string>* out) { state().out = out; state().seen.clear(); }

} // namespace melodee::ui
