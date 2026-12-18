// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
// The screen's words in French (ui/words.h).
#include "melodee/ui/words.h"

namespace melodee::ui {
namespace {
const Word words[] {
    {"Language", "Langue"},
};
}
extern const WordTable french_words;
const WordTable french_words {words, sizeof words / sizeof *words};
} // namespace melodee::ui
