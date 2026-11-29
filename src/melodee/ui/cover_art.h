// SPDX-License-Identifier: AGPL-3.0-only
#pragma once
#include <juce_graphics/juce_graphics.h>
#include <memory>
#include <string>

// Perfect'OS: an MPC kit's cover, as an MPC Live II shows its expansions. A folder holding an Expansion.xml (an MPC
// expansion, installed or unzipped onto the card) has a title, a maker, a type and a picture (its <img>, else the
// folder's first .jpg or .png). They are read off the screen thread, once a folder, the picture kept small; the
// browser (pages/samples_page.cpp) draws them beside its list.
namespace melodee::cover {

struct Art {
    juce::Image picture;          // at most `side` pixels a side; invalid: none
    juce::String title, maker, type;
};
constexpr int side = 192;

// The folder's cover if it has one and it has been read; nullptr while it is read or when it has none. Any thread
// (the screen's): it never touches the card, it asks the reader for a folder not seen yet.
std::shared_ptr<const Art> find(const std::string& folder);
// Previews and tests: find() reads the folder at once, on the calling thread.
void read_at_once(bool yes);

} // namespace melodee::cover
