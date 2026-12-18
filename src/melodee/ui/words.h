// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
#pragma once
#include <juce_core/juce_core.h>
#include <string>
#include <vector>

namespace melodee { struct Project; }

// The screen's words in the language of Settings (Settings::language). Pages keep their English: ui/paint.cpp asks here
// for each string as it measures or draws it. Screen thread only (or a host tool), as the rest of Paint.
namespace melodee::ui {

// A table's line. `english` as the page has it, or a pattern: '#' a number, a '*' at its end or its start any text,
// put back in `word` in the same order. A line in small letters serves the same words in capitals too.
struct Word { const char* english; const char* word; };
struct WordTable { const Word* words; size_t count; };
WordTable words_of(unsigned language); // an index in language_codes; none for English (ui/words_<code>.cpp)

// The language drawn from now on, and the names that are the user's (a project, a track, a sample), left as they are.
void use_words(unsigned language, std::vector<std::string> names = {});
std::vector<std::string> names_in(const Project& project);
juce::String in_words(const juce::String& english);
// While one lives, in_words() gives back what it is asked: text put in the language already, measured again.
struct OwnWords { OwnWords(); ~OwnWords(); };
// Host tools: each string asked for, once ("" stops), for the tables.
void collect_words(std::vector<std::string>* out);

} // namespace melodee::ui
