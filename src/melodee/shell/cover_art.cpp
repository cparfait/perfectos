// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: the picture a sound file carries (shell/cover_art.h).
#include "melodee/shell/cover_art.h"
#include <cctype>
#include <cstdint>
#include <cstring>
#include <filesystem>
#include <fstream>

namespace fs = std::filesystem;

namespace melodee {
namespace {

constexpr uint32_t most_bytes = 32u << 20; // a tag or a picture past this: not looked at

struct Found {
    std::string data;
    bool front = false;
    // A picture: kept if it is the first, or the first front cover (type 3).
    void offer(std::string bytes, unsigned type) {
        if (bytes.size() < 8) return;
        const auto* b = reinterpret_cast<const unsigned char*>(bytes.data());
        const bool jpeg = b[0] == 0xFF && b[1] == 0xD8, png = !std::memcmp(b, "\x89PNG", 4);
        if (!jpeg && !png) return;
        if (!data.empty() && (front || type != 3)) return;
        data = std::move(bytes);
        front = type == 3;
    }
};

uint32_t be32(const std::string& s, size_t at) {
    return at + 4 > s.size() ? 0 : uint32_t(uint8_t(s[at])) << 24 | uint32_t(uint8_t(s[at + 1])) << 16 | uint32_t(uint8_t(s[at + 2])) << 8 | uint8_t(s[at + 3]);
}
uint32_t le32(const std::string& s, size_t at) {
    return at + 4 > s.size() ? 0 : uint32_t(uint8_t(s[at + 3])) << 24 | uint32_t(uint8_t(s[at + 2])) << 16 | uint32_t(uint8_t(s[at + 1])) << 8 | uint8_t(s[at]);
}
uint32_t syncsafe(const std::string& s, size_t at) {
    return at + 4 > s.size() ? 0 : uint32_t(uint8_t(s[at]) & 0x7F) << 21 | uint32_t(uint8_t(s[at + 1]) & 0x7F) << 14 | uint32_t(uint8_t(s[at + 2]) & 0x7F) << 7 | (uint8_t(s[at + 3]) & 0x7F);
}
std::string read_at(std::ifstream& in, uint64_t at, uint32_t size) {
    std::string out(size, '\0');
    in.clear();
    in.seekg(std::streamoff(at));
    in.read(out.data(), std::streamsize(size));
    out.resize(size_t(in.gcount()));
    return out;
}
std::string undo_unsync(const std::string& s) { // ID3's FF 00 -> FF
    std::string out;
    out.reserve(s.size());
    for (size_t i = 0; i < s.size(); ++i) {
        out += s[i];
        if (uint8_t(s[i]) == 0xFF && i + 1 < s.size() && s[i + 1] == 0) ++i;
    }
    return out;
}

// A FLAC PICTURE block's body (also an Ogg comment's METADATA_BLOCK_PICTURE, decoded).
void flac_picture(const std::string& b, Found& found) {
    const uint32_t type = be32(b, 0), mime = be32(b, 4);
    if (8ull + mime + 4 > b.size()) return;
    const uint32_t desc = be32(b, 8 + mime);
    const uint64_t at = 8ull + mime + 4 + desc + 16;
    if (at + 4 > b.size()) return;
    const uint32_t size = be32(b, size_t(at));
    if (at + 4 + size > b.size()) return;
    found.offer(b.substr(size_t(at + 4), size), type);
}

// A whole ID3v2 tag, "ID3" and its header first.
void id3(std::string tag, Found& found) {
    if (tag.size() < 10 || tag.compare(0, 3, "ID3")) return;
    const unsigned version = uint8_t(tag[3]), flags = uint8_t(tag[5]);
    if (version < 2 || version > 4) return;
    std::string body = tag.substr(10, syncsafe(tag, 6));
    if ((flags & 0x80) && version < 4) body = undo_unsync(body);
    size_t at = 0;
    if ((flags & 0x40) && version == 3) at = 4 + be32(body, 0);
    if ((flags & 0x40) && version == 4) at = syncsafe(body, 0);
    const size_t head = version == 2 ? 6 : 10;
    while (at + head <= body.size() && body[at] != 0) {
        const std::string id = body.substr(at, version == 2 ? 3 : 4);
        uint32_t size = version == 2 ? (uint32_t(uint8_t(body[at + 3])) << 16 | uint32_t(uint8_t(body[at + 4])) << 8 | uint8_t(body[at + 5]))
                      : version == 4 ? syncsafe(body, at + 4) : be32(body, at + 4);
        const unsigned format = version == 2 ? 0 : uint8_t(body[at + 9]);
        at += head;
        if (at + size > body.size()) break;
        std::string frame = body.substr(at, size);
        at += size;
        if (id != "APIC" && id != "PIC") continue;
        if (version == 3 && (format & 0xC0)) continue; // compressed, encrypted
        if (version == 4) {
            if (format & 0x0C) continue;
            if (format & 0x01) frame.erase(0, 4); // the data length
            if (format & 0x02) frame = undo_unsync(frame);
        }
        if (version == 3 && (format & 0x20)) frame.erase(0, 1); // the group
        if (frame.size() < 4) continue;
        const unsigned encoding = uint8_t(frame[0]);
        size_t p = 1;
        if (version == 2) p += 3; // "JPG", "PNG"
        else { while (p < frame.size() && frame[p]) ++p; ++p; } // the MIME type
        if (p >= frame.size()) continue;
        const unsigned type = uint8_t(frame[p++]);
        if (encoding == 1 || encoding == 2) { // the words, UTF-16: ended by two zeros, on a pair
            while (p + 1 < frame.size() && (frame[p] || frame[p + 1])) p += 2;
            p += 2;
        } else {
            while (p < frame.size() && frame[p]) ++p;
            ++p;
        }
        if (p < frame.size()) found.offer(frame.substr(p), type);
    }
}

int base64_value(char c) {
    if (c >= 'A' && c <= 'Z') return c - 'A';
    if (c >= 'a' && c <= 'z') return c - 'a' + 26;
    if (c >= '0' && c <= '9') return c - '0' + 52;
    if (c == '+' || c == '-') return 62;
    if (c == '/' || c == '_') return 63;
    return -1;
}
std::string base64(const std::string& s, size_t from) {
    std::string out;
    uint32_t bits = 0;
    int count = 0;
    for (size_t i = from; i < s.size(); ++i) {
        const int v = base64_value(s[i]);
        if (v < 0) continue;
        bits = bits << 6 | uint32_t(v);
        if ((count += 6) >= 8) { count -= 8; out += char((bits >> count) & 0xFF); }
    }
    return out;
}

// Vorbis comments (after "\x03vorbis" or "OpusTags"): the pictures among them.
void vorbis_comments(const std::string& p, size_t at, Found& found) {
    const uint32_t vendor = le32(p, at);
    at += 4ull + vendor;
    const uint32_t count = le32(p, at);
    at += 4;
    for (uint32_t n = 0; n < count && at + 4 <= p.size(); ++n) {
        const uint32_t size = le32(p, at);
        at += 4;
        if (at + size > p.size()) break;
        const std::string comment = p.substr(at, size);
        at += size;
        const auto equals = comment.find('=');
        if (equals == std::string::npos) continue;
        std::string key = comment.substr(0, equals);
        for (auto& c : key) c = char(std::toupper(static_cast<unsigned char>(c)));
        if (key == "METADATA_BLOCK_PICTURE") flac_picture(base64(comment, equals + 1), found);
        else if (key == "COVERART") found.offer(base64(comment, equals + 1), 0);
    }
}

void ogg(std::ifstream& in, Found& found) {
    std::string packet;
    unsigned packets = 0, serial = 0;
    bool flac = false, first_page = true;
    uint64_t at = 0, read = 0;
    while (read < most_bytes) {
        const std::string head = read_at(in, at, 27);
        if (head.size() < 27 || head.compare(0, 4, "OggS")) return;
        const unsigned count = uint8_t(head[26]), page_serial = le32(head, 14);
        const std::string lacing = read_at(in, at + 27, count);
        if (lacing.size() < count) return;
        uint32_t body = 0;
        for (char c : lacing) body += uint8_t(c);
        const bool ours = first_page || page_serial == serial;
        if (first_page) { serial = page_serial; first_page = false; }
        if (ours) {
            const std::string data = read_at(in, at + 27 + count, body);
            size_t p = 0;
            for (char c : lacing) {
                const unsigned size = uint8_t(c);
                packet.append(data, p, size);
                p += size;
                if (size == 255) continue;
                // a whole packet
                if (packets == 0) flac = packet.size() > 5 && !packet.compare(0, 5, "\x7F" "FLAC");
                else if (flac) {
                    if (packet.size() >= 4 && (uint8_t(packet[0]) & 0x7F) == 6) flac_picture(packet.substr(4), found);
                    if (packet.empty() || (uint8_t(packet[0]) & 0x80)) return; // the last metadata block
                } else {
                    if (!packet.compare(0, 7, "\x03vorbis")) vorbis_comments(packet, 7, found);
                    else if (!packet.compare(0, 8, "OpusTags")) vorbis_comments(packet, 8, found);
                    return;
                }
                ++packets;
                packet.clear();
                if (packets > 64) return;
            }
        }
        at += 27ull + count + body;
        read += 27ull + count + body;
    }
}

void flac(std::ifstream& in, Found& found) {
    uint64_t at = 4;
    for (int n = 0; n < 128; ++n) {
        const std::string head = read_at(in, at, 4);
        if (head.size() < 4) return;
        const unsigned type = uint8_t(head[0]) & 0x7F;
        const uint32_t size = uint32_t(uint8_t(head[1])) << 16 | uint32_t(uint8_t(head[2])) << 8 | uint8_t(head[3]);
        if (type == 6 && size <= most_bytes) flac_picture(read_at(in, at + 4, size), found);
        if (uint8_t(head[0]) & 0x80) return;
        at += 4ull + size;
    }
}

// A RIFF WAV (little-endian chunk sizes) or an AIFF (big-endian): its id3 chunk.
void chunks(std::ifstream& in, bool big, Found& found) {
    uint64_t at = 12;
    for (int n = 0; n < 4096; ++n) {
        const std::string head = read_at(in, at, 8);
        if (head.size() < 8) return;
        const uint32_t size = big ? be32(head, 4) : le32(head, 4);
        std::string id = head.substr(0, 4);
        for (auto& c : id) c = char(std::tolower(static_cast<unsigned char>(c)));
        if (id == "id3 " && size <= most_bytes) id3(read_at(in, at + 8, size), found);
        at += 8ull + size + (size & 1);
    }
}

} // namespace

std::string embedded_cover(const std::string& path, std::string& ext) {
    ext.clear();
    std::ifstream in(path, std::ios::binary);
    if (!in) return {};
    const std::string head = read_at(in, 0, 12);
    if (head.size() < 12) return {};
    Found found;
    if (!head.compare(0, 3, "ID3")) {
        const uint32_t size = syncsafe(head, 6);
        if (size <= most_bytes) id3(read_at(in, 0, 10 + size), found);
    } else if (!head.compare(0, 4, "fLaC")) flac(in, found);
    else if (!head.compare(0, 4, "OggS")) ogg(in, found);
    else if (!head.compare(0, 4, "RIFF") && !head.compare(8, 4, "WAVE")) chunks(in, false, found);
    else if (!head.compare(0, 4, "FORM") && (!head.compare(8, 4, "AIFF") || !head.compare(8, 4, "AIFC"))) chunks(in, true, found);
    if (found.data.empty()) return {};
    ext = uint8_t(found.data[0]) == 0xFF ? "jpg" : "png";
    return found.data;
}

bool write_cover(const std::string& source, const std::string& folder) {
    if (source.empty()) return false;
    std::string ext;
    const std::string bytes = embedded_cover(source, ext);
    if (bytes.empty()) return false;
    std::error_code error;
    for (const char* old : {"album.jpg", "album.jpeg", "album.png"}) fs::remove(folder + "/" + old, error);
    std::ofstream out(folder + "/album." + ext, std::ios::binary | std::ios::trunc);
    out.write(bytes.data(), std::streamsize(bytes.size()));
    return bool(out);
}

} // namespace melodee
