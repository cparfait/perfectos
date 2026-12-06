// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: the picture a sound file carries (its cover), for a Beat-Train song's album.jpg (song_kit.cpp).
#pragma once
#include <string>

namespace melodee {

// The cover in a sound file's tags: an ID3v2 APIC or PIC (an MP3; a WAV's or an AIFF's id3 chunk), a FLAC PICTURE
// block, an Ogg Vorbis, Opus or FLAC stream's METADATA_BLOCK_PICTURE (or old COVERART). The front cover where one
// is marked, else the first; a JPEG or a PNG only. Its bytes and `ext` ("jpg", "png"); empty when there is none.
std::string embedded_cover(const std::string& path, std::string& ext);

// The cover of `source` as `folder`'s album.jpg or album.png (the album picture before it goes); whether one was written.
bool write_cover(const std::string& source, const std::string& folder);

} // namespace melodee
