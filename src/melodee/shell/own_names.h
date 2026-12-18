// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
#pragma once
#include "melodee/shell/sample_lists.h"
#include "melodee/shell/snapshot.h"
#include <string>
#include <vector>

namespace melodee {

// The names on the page that are the user's or the card's, which ui/words.h leaves as they are: a marker called DROP, a
// folder called Beats. Of a list, the rows near the one under the cursor, all a page can show.
inline std::vector<std::string> own_names(const Snapshot& s) {
    constexpr size_t near = 12;
    const auto& project = s.project;
    std::vector<std::string> names {project.name};
    for (const auto& track : project.tracks) if (track.used()) names.emplace_back(track.name);
    for (const auto& scene : project.scenes) if (scene.name[0]) names.emplace_back(scene.name);
    for (unsigned n = 0; n < project.song.marker_count; ++n) names.emplace_back(project.song.markers[n].name);
    for (const auto& word : s.name_choices) names.push_back(word); // the Name sheet's readings of what is typed
    auto around = [&](size_t count, size_t cursor, auto add) {
        for (size_t n = cursor > near ? cursor - near : 0; n < count && n <= cursor + near; ++n) add(n);
    };
    if (s.ui.page == PageId::Samples && !s.files_folder.empty()) // empty: the internal drive's categories
        around(s.files.size(), s.ui.files_cursor, [&](size_t n) {
            const auto& f = s.files[n];
            if (!list_folder(f.path)) { names.push_back(f.name); names.push_back(f.where); }
        });
    if (s.ui.page == PageId::Project)
        around(s.projects.entries.size(), s.ui.project_cursor, [&](size_t n) { if (!s.projects.entries[n].list) names.push_back(s.projects.entries[n].name); });
    return names;
}

} // namespace melodee
