// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
#include "melodee/ui/words.h"
#include <algorithm>
#include <mutex>
#include <string_view>
#include <unordered_map>
#include <unordered_set>

namespace melodee::ui {
namespace {
struct Table {
    std::unordered_map<std::string, std::string> exact;
    std::vector<std::pair<std::string, std::string>> before, after; // "Saved *", "* pads": the part that stays the same
};
struct State {
    std::mutex lock;
    unsigned language = 0;
    Table table;
    std::unordered_set<std::string> names;
    std::unordered_map<std::string, juce::String> known; // what was asked already
    std::vector<std::string>* out = nullptr;
    std::unordered_set<std::string> seen;
};
thread_local unsigned own = 0; // OwnWords
State& state() { static State s; return s; }

juce::String utf8(const std::string& s) { return juce::String::fromUTF8(s.data(), int(s.size())); }
std::string small(std::string s) { for (auto& c : s) if (c >= 'A' && c <= 'Z') c = char(c + 32); return s; }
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
    return nullptr;
}

bool look_up(const std::string& s, std::string& out) {
    if (const auto* w = find(s)) { out = *w; return true; }
    std::vector<std::string> numbers;
    const auto bare = without_numbers(s, numbers);
    if (!numbers.empty()) if (const auto* w = find(bare)) { out = with_numbers(*w, numbers); return true; }
    // A name before or after it: left as it is. The longest part first.
    const auto& t = state().table;
    for (const auto& [head, word] : t.before)
        if (bare.size() > head.size() && bare.compare(0, head.size(), head) == 0) {
            out = with_numbers(word + bare.substr(head.size()), numbers);
            if (state().language == 1 && out.back() == '?' && out[out.size() - 2] != ' ') out.insert(out.size() - 1, " "); // French: "Supprimer Project 2 ?"
            if (state().language == 4 && out.back() == '?' && out.rfind("\xc2\xbf", 0) != 0) out = "\xc2\xbf" + out; // Spanish: its opening mark
            return true;
        }
    for (const auto& [tail, word] : t.after)
        if (bare.size() > tail.size() && bare.compare(bare.size() - tail.size(), tail.size(), tail) == 0) { out = with_numbers(bare.substr(0, bare.size() - tail.size()) + word, numbers); return true; }
    return false;
}
} // namespace

void use_words(unsigned language, std::vector<std::string> names) {
    auto& s = state();
    std::lock_guard<std::mutex> guard(s.lock);
    std::unordered_set<std::string> now;
    if (language) for (auto& name : names) now.insert(small(std::move(name)));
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
        else s.table.exact.emplace(english, word);
    }
    auto longest = [](const auto& a, const auto& b) { return a.first.size() > b.first.size(); };
    std::stable_sort(s.table.before.begin(), s.table.before.end(), longest);
    std::stable_sort(s.table.after.begin(), s.table.after.end(), longest);
}

juce::String in_words(const juce::String& english) {
    if (own) return english;
    auto& s = state();
    std::lock_guard<std::mutex> guard(s.lock);
    if (!s.out && (!s.language || s.table.exact.empty())) return english;
    const auto key = english.toStdString();
    if (key.size() < 2) return english;
    if (s.out && s.seen.insert(key).second) s.out->push_back(key);
    if (!s.language) return english;
    if (auto at = s.known.find(key); at != s.known.end()) return at->second;
    std::string word;
    const auto out = !s.names.count(small(key)) && look_up(key, word) ? utf8(word) : english;
    if (s.known.size() > 4000) s.known.clear(); // meters and times: never grown without end
    s.known.emplace(key, out);
    return out;
}

OwnWords::OwnWords() { ++own; }
OwnWords::~OwnWords() { --own; }

void collect_words(std::vector<std::string>* out) { state().out = out; state().seen.clear(); }

} // namespace melodee::ui
