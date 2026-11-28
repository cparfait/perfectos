"""Draws Perfect'OS's pixel-art wordmark and the three images made from it.

    python make_branding.py 0.1.0

    sampleboot.png     boot-menu image for loaders such as SampleBoot (with the version)
    sampleboot.txt     the name and version shown in the loader's menu (first line)
    boot-logo.png      the wordmark on a transparent ground, for tools/boot_art.py
    boot-backdrop.png  the ground behind it, for tools/boot_art.py

All 320 x 240. Loaders cover the top and bottom 46 pixels, so everything sits
between y = 46 and y = 194. Pure standard library: the letters are the bitmap
fonts below, drawn by hand for this project, and the PNGs are written here.

The look is a nod to classic sampler front panels: a heavy slanted wordmark in
signal red on a dark ground. It is an original drawing; no manufacturer's logo,
name or lettering is copied.
"""
import struct
import sys
import zlib

W, H = 320, 240
GROUND = (16, 16, 18)
RED = (227, 38, 46)
RED_SHADE = (118, 16, 22)
WHITE = (242, 242, 242)
WHITE_SHADE = (92, 94, 100)
GREY = (150, 152, 158)
PAD = (58, 60, 66)

BOLD = {  # 7 x 9, two-pixel strokes
    "P": ["######.", "#######", "##...##", "##...##", "#######", "######.", "##.....", "##.....", "##....."],
    "E": ["#######", "#######", "##.....", "######.", "######.", "##.....", "##.....", "#######", "#######"],
    "R": ["######.", "#######", "##...##", "##...##", "######.", "#####..", "##.###.", "##..###", "##...##"],
    "F": ["#######", "#######", "##.....", "######.", "######.", "##.....", "##.....", "##.....", "##....."],
    "C": [".#####.", "#######", "##...##", "##.....", "##.....", "##.....", "##...##", "#######", ".#####."],
    "T": ["#######", "#######", "..###..", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
    "'": ["..##...", "..##...", ".##....", ".......", ".......", ".......", ".......", ".......", "......."],
    "O": [".#####.", "#######", "##...##", "##...##", "##...##", "##...##", "##...##", "#######", ".#####."],
    "S": [".######", "#######", "##.....", "######.", ".######", ".....##", ".....##", "#######", "######."],
}
SMALL = {  # 5 x 7
    "V": ["#...#", "#...#", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
    ".": [".....", ".....", ".....", ".....", ".....", ".##..", ".##.."],
    "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
    "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
    "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
    "3": ["####.", "....#", "....#", ".###.", "....#", "....#", "####."],
    "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
    "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
    "6": [".###.", "#....", "#....", "####.", "#...#", "#...#", ".###."],
    "7": ["#####", "....#", "...#.", "..#..", "..#..", "..#..", "..#.."],
    "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
    "9": [".###.", "#...#", "#...#", ".####", "....#", "....#", ".###."],
}

NAME, SCALE, GAP = "PERFECT'OS", 3, 3
LEAN = 8                                    # pixels the top row leans right of the bottom one
WORD_W = len(NAME) * 7 * SCALE + (len(NAME) - 1) * GAP + LEAN
WORD_H = 9 * SCALE
WORD_X = (W - WORD_W) // 2
WORD_Y = 96


def new(colour):
    return [[colour] * W for _ in range(H)]


def rect(img, x0, y0, w, h, colour):
    for y in range(max(0, y0), min(H, y0 + h)):
        row = img[y]
        for x in range(max(0, x0), min(W, x0 + w)):
            row[x] = colour


def word(img, dx, dy, red, white):
    """The slanted wordmark: PERFECT in `red`, 'OS in `white`."""
    x = WORD_X + dx
    for index, char in enumerate(NAME):
        colour = red if index < 7 else white
        for gy, line in enumerate(BOLD[char]):
            lean = LEAN - gy
            for gx, cell in enumerate(line):
                if cell == "#":
                    rect(img, x + lean + gx * SCALE, WORD_Y + dy + gy * SCALE, SCALE, SCALE, colour)
        x += 7 * SCALE + GAP


def small(img, x, y, string, colour):
    for char in string:
        for gy, line in enumerate(SMALL[char]):
            for gx, cell in enumerate(line):
                if cell == "#":
                    rect(img, x + gx, y + gy, 1, 1, colour)
        x += 6


def mark(img):
    word(img, 2, 2, RED_SHADE, WHITE_SHADE)     # hard pixel shadow, down and right
    word(img, 0, 0, RED, WHITE)
    rect(img, WORD_X, WORD_Y + WORD_H + 7, WORD_W, 2, RED)
    for pad in range(4):                        # four pads, the last one lit
        rect(img, WORD_X + pad * 12, WORD_Y + WORD_H + 15, 9, 9, RED if pad == 3 else PAD)


def png(img, alpha_key=None):
    """8-bit RGB, or RGBA with `alpha_key` pixels fully transparent."""
    def chunk(kind, data):
        body = kind + data
        return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body))
    rows = []
    for row in img:
        if alpha_key is None:
            rows.append(b"\x00" + bytes(c for p in row for c in p))
        else:
            rows.append(b"\x00" + bytes(c for p in row for c in ((0, 0, 0, 0) if p == alpha_key else p + (255,))))
    head = struct.pack(">IIBBBBB", W, H, 8, 2 if alpha_key is None else 6, 0, 0, 0)
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", head)
            + chunk(b"IDAT", zlib.compress(b"".join(rows), 9)) + chunk(b"IEND", b""))


def crop(img, key, name):
    """The drawing alone, cut to its bounding box, on transparency: the web page's header logo."""
    ys = [y for y in range(H) if any(p != key for p in img[y])]
    xs = [x for x in range(W) if any(img[y][x] != key for y in ys)]
    part = [row[xs[0]:xs[-1] + 1] for row in img[ys[0]:ys[-1] + 1]]
    width, height = len(part[0]), len(part)

    def chunk(kind, data):
        body = kind + data
        return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body))
    rows = b"".join(b"\x00" + bytes(c for p in row for c in ((0, 0, 0, 0) if p == key else p + (255,))) for row in part)
    head = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    with open(name, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", head) + chunk(b"IDAT", zlib.compress(rows, 9)) + chunk(b"IEND", b""))
    return width, height


def main(version):
    for char in version:
        if char not in SMALL:
            raise SystemExit(f"version {version!r}: only digits and dots can be drawn")
    menu = new(GROUND)
    mark(menu)
    label = "V" + version
    small(menu, WORD_X + WORD_W - len(label) * 6 + 1, WORD_Y + WORD_H + 16, label, GREY)
    open("sampleboot.png", "wb").write(png(menu))
    key = (1, 2, 3)                             # a colour the drawing never uses
    logo = new(key)
    mark(logo)
    open("boot-logo.png", "wb").write(png(logo, alpha_key=key))
    open("boot-backdrop.png", "wb").write(png(new(GROUND)))
    crop(logo, key, "wordmark.png")
    open("sampleboot.txt", "w", newline="\n").write(
        f"Perfect'OS {version}\n\nThe first line of this file is the name shown in the SampleBoot menu.\n"
        "The rest of the file is ignored.\n")
    print("made sampleboot.png, sampleboot.txt, boot-logo.png and boot-backdrop.png for Perfect'OS", version)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("usage: python make_branding.py VERSION   (for example 0.1.0)")
    main(sys.argv[1])
