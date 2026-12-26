#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Kerem Kilic (Ellic Studio)
"""Builds the web page's bundle (src/melodee/web/web_bundle.h).

The device page, the Get more page, the quickstart and the user guide are
written as HTML pages in the shell of src/melodee/web/static/shell.html,
beside the style sheet, the scripts and every image the docs show. Every
page's menu has the Get more tab; the server takes it out where there is no
module manager (melodee/web/schwung_routes.h: melodee-move). The docs are
converted from their Markdown here: headings, paragraphs, lists, tables,
images, links, bold and code, which is all the user docs use. Links between
them become the page's own; links to other files go to the repository on
GitHub.

Usage: web_bundle.py OUT.bin
"""
import html
import json
import re
import struct
import sys
import zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from web_words import MANUAL as MANUAL_WORDS, SEARCH, SHEET, TABS, from_english  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
# Perfect'OS serves its French guide (docs/fr: GUIDE.md, QUICKSTART.md, guide/, glossaire.md) when it is there.
MANUAL = DOCS / "fr" if (DOCS / "fr" / "GUIDE.md").is_file() else DOCS
FRENCH = MANUAL != DOCS
L_FR = {'quickstart': 'Démarrage rapide', 'quickstart_title': 'Du zip à ton premier beat', 'manual': 'Manuel', 'guide_title': 'Guide de Perfect&#39;OS', 'chapter': 'Chapitre', 'chapters': 'Chapitres', 'previous': 'Précédent', 'next': 'Suivant', 'on_this_page': 'Sur cette page', 'files': 'Fichiers'}
L_EN = {'quickstart': 'Quickstart', 'quickstart_title': 'From the zip to a saved beat', 'manual': 'Manual', 'guide_title': 'Perfect&#39;OS user guide', 'chapter': 'Chapter', 'chapters': 'Chapters', 'previous': 'Previous', 'next': 'Next', 'on_this_page': 'On this page', 'files': 'Files'}
L = L_FR if FRENCH else L_EN  # the pages' own words, in the language being built
LANG = "fr" if FRENCH else "en"
STATIC = ROOT / "src/melodee/web/static"
REPO = "https://github.com/keremimo/melodee-sample/blob/main/"
TYPES = {".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
         ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml",
         ".json": "application/json; charset=utf-8"}


def slug(text):
    """A heading's anchor as GitHub makes it."""
    text = re.sub(r"<[^>]+>", "", text).strip().lower()
    text = re.sub(r"[^\w\- ]", "", text)
    return text.replace(" ", "-")


def translated(language):
    """docs/<language> holds the whole manual."""
    return all((DOCS / language / name).is_file() for name in ["GUIDE.md", "QUICKSTART.md", "cheat-sheet.md"]
               + ["guide/" + path.name for path in (DOCS / "guide").glob("*.md")])


def page_of(path):
    """The page a docs file is served as, or None."""
    rel = path.relative_to(MANUAL).as_posix() if path.is_relative_to(MANUAL) else None
    if rel == "glossaire.md":
        return "/docs/manual/glossaire"
    if rel == "premiers-pas/README.md":
        return "/docs/premiers-pas"
    if rel and rel.startswith("premiers-pas/") and rel.endswith(".md"):
        return "/docs/premiers-pas/" + rel[len("premiers-pas/"):-3]
    if rel in ("fiche.md", "cheat-sheet.md"):  # Perfect'OS: the one-page sheet, French or English
        return "/docs/fiche"
    if rel and rel.startswith("fr/premiers-pas/") and rel.endswith(".md"):  # the English pages' link to the French course
        stem = rel[len("fr/premiers-pas/"):-3]  # "/./": the English pages keep it French (no /en put before it)
        return "/./docs/premiers-pas" + ("" if stem == "README" else "/" + stem)
    if rel == "QUICKSTART.md":
        return "/docs/quickstart"
    if rel == "GUIDE.md":
        return "/docs/manual"
    if rel and rel.startswith("guide/") and rel.endswith(".md"):
        return "/docs/manual/" + rel[len("guide/"):-3]
    return None


class Converter:
    def __init__(self, source):
        self.source = source
        self.images = set()
        self.headings = []  # (level, text, id)
        self.ids = {}

    def href(self, target):
        if re.match(r"[a-z]+:", target) or target.startswith("#"):
            return target
        path, _, anchor = target.partition("#")
        resolved = (self.source.parent / path).resolve()
        page = page_of(resolved)
        if page:
            return page + ("#" + anchor if anchor else "")
        return REPO + resolved.relative_to(ROOT).as_posix() + ("#" + anchor if anchor else "")

    def image(self, target):
        resolved = (self.source.parent / target).resolve()
        rel = resolved.relative_to(DOCS / "images").as_posix()
        self.images.add(rel)
        return "/img/" + rel

    def inline(self, text):
        codes = []

        def keep(match):
            codes.append("<code>" + html.escape(match.group(1)) + "</code>")
            return "\x00%d\x00" % (len(codes) - 1)

        text = re.sub(r"`([^`]+)`", keep, text)
        text = html.escape(text, quote=False)
        text = re.sub(r"!\[([^\]]*)\]\(([^)\s]+)\)",
                      lambda m: '<img src="%s" alt="%s" loading="lazy">' % (self.image(m.group(2)), html.escape(m.group(1))), text)
        text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", lambda m: self.link(m.group(1), m.group(2)), text)
        text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
        # A button or knob printed on the MPC (SHIFT, K1, PAD BANK): drawn as a key.
        text = re.sub(r"<strong>((?=[^<]*[A-Z])[A-Z0-9][A-Z0-9 +\-/.]*)</strong>", r'<strong class="key">\1</strong>', text)
        text = re.sub(r"(?<![\w*])\*(\S(?:.*?\S)?)\*(?![\w*])", r"<em>\1</em>", text)
        return re.sub("\x00(\\d+)\x00", lambda m: codes[int(m.group(1))], text)

    def link(self, label, target):
        target = self.href(html.unescape(target))
        outside = target.startswith("http")
        return '<a href="%s"%s>%s</a>' % (html.escape(target), ' target="_blank" rel="noopener"' if outside else "", label)

    def heading(self, level, text):
        base = slug(text)
        n = self.ids.get(base, 0)
        self.ids[base] = n + 1
        anchor = base if n == 0 else "%s-%d" % (base, n)
        body = self.inline(text)
        self.headings.append((level, body, anchor))
        return '<h%d id="%s">%s</h%d>' % (level, anchor, body, level)

    def table(self, rows):
        def cells(line):
            line = line.strip().strip("|")
            return [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", line)]

        head, aligns = cells(rows[0]), cells(rows[1])
        align = ["right" if a.endswith(":") and not a.startswith(":") else "center" if a.startswith(":") and a.endswith(":") else ""
                 for a in aligns]

        def row(tag, values):
            out = []
            for i, v in enumerate(values):
                a = ' style="text-align:%s"' % align[i] if i < len(align) and align[i] else ""
                out.append("<%s%s>%s</%s>" % (tag, a, self.inline(v), tag))
            return "<tr>" + "".join(out) + "</tr>"

        body = "".join(row("td", cells(r)) for r in rows[2:])
        return '<div class="table"><table><thead>%s</thead><tbody>%s</tbody></table></div>' % (row("th", head), body)

    def lists(self, items):
        """items: (indent, ordered, text). Nested by indent."""
        out, stack = [], []  # stack of (indent, tag)
        for indent, ordered, text in items:
            tag = "ol" if ordered else "ul"
            while stack and indent < stack[-1][0]:
                out.append("</li></%s>" % stack.pop()[1])
            if not stack or indent > stack[-1][0]:
                out.append("<%s>" % tag)
                stack.append((indent, tag))
            else:
                out.append("</li>")
            out.append("<li>" + self.inline(text))
        while stack:
            out.append("</li></%s>" % stack.pop()[1])
        return "".join(out)

    def convert(self, text):
        lines = text.split("\n")
        out, i = [], 0
        item = re.compile(r"^( *)([-*]|\d+\.) +(.*)$")
        while i < len(lines):
            line = lines[i]
            if not line.strip():
                i += 1
                continue
            m = re.match(r"^(#{1,6}) +(.*)$", line)
            if m:
                out.append(self.heading(len(m.group(1)), m.group(2).strip()))
                i += 1
                continue
            if re.match(r"^-{3,}\s*$", line):
                out.append("<hr>")
                i += 1
                continue
            if line.startswith(">"):  # Perfect'OS: a quote is a note beside the text ("Pour aller plus loin")
                quote = []
                while i < len(lines) and lines[i].startswith(">"):
                    quote.append(re.sub(r"^> ?", "", lines[i]))
                    i += 1
                kind = "deeper" if re.match(r"\*\*(Pour aller plus loin|Going further|What next|Wie geht es weiter|E adesso|¿Y ahora|Co dalej|接下来|次は|다음은)", quote[0]) else "plain"
                out.append('<div class="note note-%s" role="note">%s</div>' % (kind, self.convert("\n".join(quote))))
                continue
            if line.startswith("|") and i + 1 < len(lines) and re.match(r"^\|?\s*:?-+", lines[i + 1]):
                rows = []
                while i < len(lines) and lines[i].startswith("|"):
                    rows.append(lines[i])
                    i += 1
                out.append(self.table(rows))
                continue
            if item.match(line):
                items = []
                while i < len(lines):
                    line = lines[i]
                    m = item.match(line)
                    if m:
                        items.append([len(m.group(1)), m.group(2)[0].isdigit(), m.group(3)])
                    elif line.strip() and (line.startswith(" ") or lines[i - 1].strip()):
                        # an item's next line: indented, or straight after it (no blank line between)
                        if lines[i - 1].strip() or line.startswith(" "):
                            items[-1][2] += " " + line.strip()
                    elif not line.strip():
                        nxt = next((l for l in lines[i + 1:] if l.strip()), "")
                        if not (item.match(nxt) or nxt.startswith("  ")):
                            break
                    else:
                        break
                    i += 1
                out.append(self.lists(items))
                continue
            para = []
            while i < len(lines) and lines[i].strip() and not re.match(r"^(#{1,6} |\||-{3,}\s*$|>)", lines[i]) and not item.match(lines[i]):
                para.append(lines[i].strip())
                i += 1
            body = self.inline(" ".join(para))
            if re.fullmatch(r'<img [^>]+>', body):
                alt = re.search(r'alt="([^"]*)"', body).group(1)
                out.append("<figure>%s%s</figure>" % (body, "<figcaption>%s</figcaption>" % alt if alt else ""))
            else:
                out.append("<p>%s</p>" % body)
        return "\n".join(out)


def nav_lines_out(text):
    """A chapter's "Previous · Contents · Next" lines and the rule before the last: the page draws its own."""
    lines = [l for l in text.split("\n") if not re.match(r"^(Previous:|Next:|\[Contents\]|Précédent\s?:|Suivant\s?:|\[Sommaire\]|\[← Précédent\])", l.strip())
             and not re.search(r"· \[Sommaire\]\(README\.md\)", l)]
    while lines and (not lines[-1].strip() or re.match(r"^-{3,}\s*$", lines[-1])):
        lines.pop()
    return "\n".join(lines)


def chapters():
    """The guide's chapters in GUIDE.md's order: (slug, title, sections)."""
    out = []
    for line in (MANUAL / "GUIDE.md").read_text(encoding="utf-8").split("\n"):
        m = re.match(r"^\d+\. \[([^\]]+)\]\(guide/([\w-]+)\.md\)", line)
        if m:
            out.append([m.group(2), m.group(1), []])
        m = re.match(r"^ +- \[([^\]]+)\]\(guide/[\w-]+\.md#([\w-]+)\)", line)
        if m and out:
            out[-1][2].append((m.group(1), m.group(2)))
    return out


# The Get more page shows text from Schwung's catalog, which anyone can write to: it allows no script but the MPC's own
# files, and loads nothing from anywhere else (the server sends no policy of its own).
MODULES_POLICY = ("default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; "
                  "base-uri 'none'; form-action 'none'")


ENGLISH_WORDS = [  # the device and files pages (static/*.html) are written in French; their English pages
    ("Carte SD", "SD card"), ("Écran du MPC", "MPC screen"), (">en direct<", ">live<"), ("L'écran du MPC, en direct", "The MPC's screen, live"),
    ("Mise à jour", "Update"), ("Zip de version", "Release .zip"), ("Dépose ici ou choisis", "Drop here or choose"),
    (">Envoyer<", ">Send<"), (">Envoi<", ">Send<"), ("Installer sur le MPC", "Install on MPC"), (">Sauvegarde<", ">Save<"),
    (">Vérification<", ">Check<"), (">Copie<", ">Copy<"), (">Redémarrage<", ">Restart<"), (">Installer<", ">Install<"),
    (">Installés<", ">Installed<"), ("Premiers pas", "First steps"), ("Apprendre pas à pas", "Learn step by step"),
    ("<li>La machine</li><li>Jouer et enregistrer</li><li>Sampler, chop et stems</li><li>Mixer et faire un morceau</li>",
     "<li>The machine</li><li>Play and record</li><li>Sample, chop and stems</li><li>Mix and make a song</li>"),
    ("Démarrage rapide", "Quickstart"), ("Du zip à ton premier beat", "From the zip to a saved beat"), (">Manuel<", ">Manual<"),
    ("chapitres", "chapters"), ("Lecture seule", "Read-only"), ("        Dossier\n", "        Folder\n"),
    ("        Envoyer\n", "        Upload\n"), ("Dépose ici pour envoyer", "Drop to upload here"), ("        Dossier de kit\n", "        Kit folder\n"),
    ("Un dossier entier, ses sous-dossiers compris (un kit MPC)", "A whole folder, its subfolders too (an MPC kit)"),
]


# The Get more tab (modules.html, in English; modules-words.js puts it in the page's language), in each language.
def modules_page():
    return shell(TABS[LANG][2] + " · Perfect'OS" if LANG != "fr" else "Plus de plug-ins · Perfect'OS", "modules",
                 (STATIC / "modules.html").read_text(encoding="utf-8"),
                 head='\n<meta http-equiv="Content-Security-Policy" content="%s">' % MODULES_POLICY)


def to_english(page):
    for fr, en in ENGLISH_WORDS:
        page = page.replace(fr, en)
    return page


# Perfect'OS: Song to Kit's tab (songkit.html), in each language.
SONGKIT_TAB = {"fr": "Morceau → Kit", "en": "Song → Kit", "de": "Song → Kit", "it": "Brano → Kit", "es": "Canción → Kit",
               "pl": "Song → Kit", "zh": "Song → Kit", "ja": "Song → Kit", "ko": "Song → Kit",
               "nl": "Nummer → Kit", "ru": "Трек → Кит", "uk": "Трек → Кіт", "pt": "Música → Kit"}


def shell(title, active, main, description="", head=""):
    page = (STATIC / "shell.html").read_text(encoding="utf-8")
    current = {k: ' aria-current="page"' if k == active else "" for k in ("device", "files", "modules", "onboarding", "quickstart", "manual", "beattrain", "songkit")}
    page = page.replace("{{songkit}}>Morceau → Kit<", "{{songkit}}>%s<" % SONGKIT_TAB[LANG])
    if LANG == "fr":
        page = page.replace('<html lang="en">', '<html lang="fr">')
    else:  # the other languages' pages: their tabs, under /<language>; the manual is French and English (docs/)
        for key, word in zip(("device", "files", "modules", "onboarding", "quickstart", "manual"), TABS[LANG]):
            page = re.sub(r"(\{\{%s\}\}>)[^<]+(</a>)" % key, lambda m, word=word: m.group(1) + word + m.group(2), page)
        page = page.replace('href="/"', 'href="/%s"' % LANG).replace('href="/files"', 'href="/%s/files"' % LANG).replace('href="/modules"', 'href="/%s/modules"' % LANG).replace('href="/beattrain"', 'href="/%s/beattrain"' % LANG).replace('href="/songkit"', 'href="/%s/songkit"' % LANG)
        at = LANG if translated(LANG) else "en"  # the manual in this language when docs/<language> has it
        page = page.replace('href="/docs/', 'href="/%s/docs/' % at).replace('href="/%s/docs/premiers-pas"' % at, 'href="/%s/docs/quickstart"' % at)
        page = page.replace('<html lang="en">', '<html lang="%s">' % LANG)
    return (page.replace("{{title}}", html.escape(title))
                .replace("{{head}}", head)
                .replace("{{device}}", current["device"])
                .replace("{{files}}", current["files"])
                .replace("{{onboarding}}", current["onboarding"])
                .replace("{{modules}}", current["modules"])
                .replace("{{quickstart}}", current["quickstart"])
                .replace("{{manual}}", current["manual"])
                .replace("{{beattrain}}", current["beattrain"])
                .replace("{{songkit}}", current["songkit"])
                .replace("{{main}}", main))


def toc(headings, here=""):
    items = "".join('<li><a href="%s#%s">%s</a></li>' % (here, a, re.sub(r"<[^>]+>", "", t)) for lvl, t, a in headings if lvl == 2)
    return '<nav class="toc" aria-label="%s"><p class="label">%s</p><ol>%s</ol></nav>' % (L["on_this_page"], L["on_this_page"], items)


def read_png(path):
    """An 8-bit palette PNG (non-interlaced): (width, height, rows of indices, PLTE, tRNS). No Pillow on the builder."""
    data = path.read_bytes()
    at, chunks, idat = 8, {}, b""
    while at < len(data):
        size, kind = struct.unpack(">I4s", data[at:at + 8])
        body = data[at + 8:at + 8 + size]
        at += 12 + size
        if kind == b"IDAT":
            idat += body
        else:
            chunks.setdefault(kind, body)
    width, height, depth, colour, _, _, interlace = struct.unpack(">IIBBBBB", chunks[b"IHDR"])
    assert depth == 8 and colour == 3 and not interlace, "wordmark: 8-bit palette, not interlaced"
    raw, rows, prev, at = zlib.decompress(idat), [], bytearray(width), 0
    for _ in range(height):
        kind, line = raw[at], bytearray(raw[at + 1:at + 1 + width])
        at += 1 + width
        for x in range(width):
            a = line[x - 1] if x else 0
            b = prev[x]
            c = prev[x - 1] if x else 0
            if kind == 1:
                line[x] = (line[x] + a) & 255
            elif kind == 2:
                line[x] = (line[x] + b) & 255
            elif kind == 3:
                line[x] = (line[x] + (a + b) // 2) & 255
            elif kind == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                line[x] = (line[x] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
        rows.append(bytes(line))
        prev = line
    return width, height, rows, chunks[b"PLTE"], chunks.get(b"tRNS", b"")


def write_png(width, height, rows, plte, trns):
    def chunk(kind, body):
        return struct.pack(">I", len(body)) + kind + body + struct.pack(">I", zlib.crc32(kind + body) & 0xFFFFFFFF)
    raw = b"".join(b"\x00" + bytes(r) for r in rows)
    out = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 3, 0, 0, 0)) + chunk(b"PLTE", plte)
    if trns:
        out += chunk(b"tRNS", trns)
    return out + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")


def logo(scale_to):
    """docs/images/melodee-wordmark.png (the art drawn 4x) as the word alone, no dash at either side, at
    `scale_to` screen pixels for each of the art's pixels: every art pixel a square block, nothing smoothed."""
    width, height, rows, plte, trns = read_png(DOCS / "images/melodee-wordmark.png")
    seen = lambda v: v >= len(trns) or trns[v] > 0
    art = 4
    w, h = width // art, height // art
    grid = [[rows[y * art][x * art] for x in range(w)] for y in range(h)]
    # The dashes sit in a band of rows in the middle; the word reaches above or below it in every column but the
    # dashes'. From each side, the columns whose pixels all lie in the band are dash (or the gap before the word).
    left_band = {y for y in range(h) if any(seen(grid[y][x]) for x in range(w // 8))}
    def dash(x):
        ys = [y for y in range(h) if seen(grid[y][x])]
        return all(y in left_band for y in ys)
    first = 0
    while first < w and dash(first):
        first += 1
    last = w - 1
    while last > first and dash(last):
        last -= 1
    top = next(y for y in range(h) if any(seen(grid[y][x]) for x in range(first, last + 1)))
    bottom = next(y for y in range(h - 1, -1, -1) if any(seen(grid[y][x]) for x in range(first, last + 1)))
    cut = [row[first:last + 1] for row in grid[top:bottom + 1]]
    big = [bytes(v for v in row for _ in range(scale_to)) for row in cut for _ in range(scale_to)]
    return write_png(len(cut[0]) * scale_to, len(cut) * scale_to, big, plte, trns), (len(cut[0]), len(cut))


# Perfect'OS: search in the docs. A field at the top of each doc page's side and on the manual's contents page sends
# to /docs/search, where docsearch.js looks the words up in /docs/search.json: a line per section of every doc page.
SEARCH_WORDS = {"fr": ("Rechercher dans la doc", "Recherche", "Chercher dans la doc"),
                "en": ("Search the docs", "Search", "Search the docs"), **SEARCH}


def search_form():
    placeholder = SEARCH_WORDS[LANG][0]
    return ('<form class="docsearch" action="/docs/search" role="search"><input type="search" name="q" '
            'placeholder="%s…" aria-label="%s" autocomplete="off"></form>' % (placeholder, placeholder))


def plain(fragment):
    text = html.unescape(re.sub(r"<[^>]+>", " ", fragment))
    return re.sub(r"\s+", " ", text).strip()


def search_index(pages):
    """[url, page title, section heading, section text] for every section (h2, h3) of the doc pages."""
    entries = []
    for path, page in sorted(pages.items()):
        if not path.startswith("/docs/") or path == "/docs/search":
            continue
        title = plain(re.search(r"<title>(.*?)</title>", page, re.S).group(1)).replace(" · Perfect'OS", "")
        found = re.search(r'<article class="doc">(.*?)</article>', page, re.S) or re.search(r'<div class="manual-index">(.*)</div>', page, re.S)
        if not found:
            continue
        body = re.sub(r'<nav class="pager">.*?</nav>', "", found.group(1), flags=re.S)
        pieces = re.split(r'(<h[23] id="[^"]+">.*?</h[23]>)', body, flags=re.S)
        heading, anchor = "", ""
        for piece in pieces:
            m = re.match(r'<h[23] id="([^"]+)">(.*?)</h[23]>', piece, re.S)
            if m:
                anchor, heading = m.group(1), plain(m.group(2))
                continue
            text = plain(piece)
            if text or heading:
                entries.append([path + ("#" + anchor if anchor else ""), title, heading, text])
    return json.dumps(entries, ensure_ascii=False, separators=(",", ":"))


def search_page():
    words = SEARCH_WORDS[LANG]
    return shell(words[1] + " · Perfect'OS", "manual",
        '<div class="docsearch-page"><p class="kicker">%s</p><h1>%s</h1>'
        '<form class="docsearch" action="/docs/search" role="search"><input type="search" name="q" id="ds-q" '
        'placeholder="%s…" aria-label="%s" autocomplete="off" autofocus></form>'
        '<p class="aside" id="ds-count"></p><ol class="ds-results" id="ds-results"></ol></div>'
        '<script src="/docsearch.js" defer></script>' % (L["manual"], words[2], words[0], words[0]))


# Perfect'OS: the course's parts (docs/fr/premiers-pas), each drawn as what it is: what you will learn, the steps to
# do with what to check after each, what to do when it does not work, the recap, the challenge, going further.
PARTS = {"ce que tu vas apprendre": "learn", "avant de commencer": "before", "comprendre": "understand",
         "à toi de jouer": "do", "ça ne marche pas ?": "help", "récapitulatif": "recap", "petit défi": "challenge",
         "pour aller plus loin": "more", "what you will learn": "learn", "before you start": "before",
         "your turn": "do", "if it does not work": "help", "recap": "recap", "going further": "more"}
EXPECT = re.compile(r"\s*(Tu dois (?:voir|entendre|sentir|lire)|You should (?:see|hear))\s*:\s*(.*?)(?=<figure|<img|</li>|</p>|<ol|<ul)", re.S)


def didactic(body):
    """A section for each h2, of its part's kind; "Tu dois voir : ..." set apart, what to check after a step."""
    pieces = re.split(r'(?=<h2 id=")', body)
    out = [pieces[0]]
    for piece in pieces[1:]:
        title = plain(re.match(r'<h2 id="[^"]*">(.*?)</h2>', piece, re.S).group(1)).replace(chr(160), " ").lower()
        kind = PARTS.get(title)
        out.append('<section class="part%s">%s</section>' % (" part-" + kind if kind else "", piece))
    return EXPECT.sub(lambda m: '<span class="expect"><span class="expect-label">%s</span> %s</span>' % (m.group(1), m.group(2)), "".join(out))


def course_pads(n, count, stems):
    """Premiers pas's modules as a row of pads: this one lit, those before it done."""
    pads = "".join('<a class="cpad%s" href="/docs/premiers-pas/%s" title="Module %d"%s>%d</a>' % (
        " here" if k == n else " done" if k < n else "", stems[k], k, ' aria-current="step"' if k == n else "", k)
        for k in range(count))
    return ('<nav class="course-pads" aria-label="Module %d sur %d">%s<span class="cpad-word">Module %d sur %d</span></nav>'
            % (n, count - 1, pads, n, count - 1))


def build_docs(files, images):
    # Quickstart: one page, its sections at the side.
    qs = Converter(MANUAL / "QUICKSTART.md")
    body = qs.convert((MANUAL / "QUICKSTART.md").read_text(encoding="utf-8"))
    body = re.sub(r"^<h1[^>]*>.*?</h1>\n<p>.*?</p>\n<ol>.*?</ol>", "", body, count=1, flags=re.S)  # its own contents list
    body = didactic(body)
    files["/docs/quickstart"] = shell(L["quickstart"] + " · Perfect'OS", "onboarding",  # under Premiers pas's tab
        '<div class="doc-layout"><aside>%s</aside><article class="doc"><p class="kicker">%s</p>'
        '<h1>%s</h1>%s</article></div>' % (toc(qs.headings), L["quickstart"], L["quickstart_title"], body))
    images |= qs.images

    # Perfect'OS: the one-page sheet (docs/fr/fiche.md, docs/cheat-sheet.md), to read or print.
    sheet = MANUAL / ("fiche.md" if (MANUAL / "fiche.md").is_file() else "cheat-sheet.md")
    if sheet.is_file():
        sc = Converter(sheet)
        sheet_body = sc.convert(sheet.read_text(encoding="utf-8"))
        files["/docs/fiche"] = shell({"fr": "Fiche", **SHEET}.get(LANG, "Cheat sheet") + " · Perfect'OS", "onboarding",
            '<div class="doc-layout"><aside>%s</aside><article class="doc">%s</article></div>' % (toc(sc.headings), sheet_body))
        images |= sc.images

    # The manual: a contents page of chapter cards, then a page per chapter.
    parts = chapters()
    guide = Converter(MANUAL / "GUIDE.md")
    intro = re.split(r"^## (?:Contents|Sommaire)", (MANUAL / "GUIDE.md").read_text(encoding="utf-8"), maxsplit=1, flags=re.M)[0]
    intro_html = guide.convert("\n".join(l for l in intro.split("\n") if not l.startswith("# ")))
    cards = "".join(
        '<a class="chapter" href="/docs/manual/%s"><span class="num">%02d</span><span class="name">%s</span>'
        '<span class="sections">%s</span></a>' % (s, n + 1, html.escape(t), html.escape(" · ".join(x for x, _ in secs[:4]) + (" …" if len(secs) > 4 else "")))
        for n, (s, t, secs) in enumerate(parts))
    files["/docs/manual"] = shell(L["manual"] + " · Perfect'OS", "manual",
        '<div class="manual-index"><p class="kicker">%s</p><h1>%s</h1><div class="lead">%s</div>'
        '<div class="chapters">%s</div></div>' % (L["manual"], L["guide_title"], intro_html, cards))
    for n, (s, title, _) in enumerate(parts):
        source = MANUAL / "guide" / (s + ".md")
        if not source.is_file():  # the glossary sits beside the guide: docs/fr/glossaire.md
            source = MANUAL / (s + ".md")
        conv = Converter(source)
        body = conv.convert(nav_lines_out(source.read_text(encoding="utf-8")))
        body = didactic(re.sub(r"^<h1[^>]*>.*?</h1>", "", body, count=1, flags=re.S))
        images |= conv.images
        side = "".join(
            '<li%s><a href="/docs/manual/%s"><span class="num">%02d</span>%s</a>%s</li>' % (
                ' class="here"' if k == n else "", ps, k + 1, html.escape(pt),
                toc(conv.headings).replace('<nav class="toc" aria-label="%s"><p class="label">%s</p>' % (L["on_this_page"], L["on_this_page"]), '<nav class="toc">') if k == n else "")
            for k, (ps, pt, _) in enumerate(parts))
        prev_next = '<nav class="pager">'
        if n > 0:
            prev_next += '<a class="prev" href="/docs/manual/%s"><span class="label">%s</span>%s</a>' % (parts[n - 1][0], L["previous"], html.escape(parts[n - 1][1]))
        if n + 1 < len(parts):
            prev_next += '<a class="next" href="/docs/manual/%s"><span class="label">%s</span>%s</a>' % (parts[n + 1][0], L["next"], html.escape(parts[n + 1][1]))
        prev_next += "</nav>"
        files["/docs/manual/" + s] = shell(title + " · Perfect'OS", "manual",
            '<div class="doc-layout"><aside><details class="chapters-menu" open><summary>%s</summary><ol class="chapter-list">%s</ol>'
            '</details></aside><article class="doc"><p class="kicker">%s %d</p><h1>%s</h1>%s%s</article></div>'
            % (L["chapters"], side, L["chapter"], n + 1, html.escape(title), body, prev_next))

    # Premiers pas (docs/fr/premiers-pas): the onboarding course, its contents page then a page a module.
    course = MANUAL / "premiers-pas"
    if (course / "README.md").is_file():
        modules = sorted(m for m in course.glob("[0-9][0-9]-*.md"))
        conv = Converter(course / "README.md")
        body = conv.convert(nav_lines_out((course / "README.md").read_text(encoding="utf-8")))
        images |= conv.images
        files["/docs/premiers-pas"] = shell("Premiers pas · Perfect'OS", "onboarding",
            '<div class="doc-layout"><aside></aside><article class="doc"><p class="kicker">Premiers pas</p>%s</article></div>' % body)
        for n, path in enumerate(modules):
            conv = Converter(path)
            body = didactic(conv.convert(nav_lines_out(path.read_text(encoding="utf-8"))))
            images |= conv.images
            title = next((t for lvl, t, a in conv.headings if lvl == 1), path.stem)
            pager = '<nav class="pager">'
            if n > 0:
                pager += '<a class="prev" href="/docs/premiers-pas/%s"><span class="label">%s</span>Module %d</a>' % (modules[n - 1].stem, L["previous"], n - 1)
            if n + 1 < len(modules):
                pager += '<a class="next" href="/docs/premiers-pas/%s"><span class="label">%s</span>Module %d</a>' % (modules[n + 1].stem, L["next"], n + 1)
            pager += "</nav>"
            files["/docs/premiers-pas/" + path.stem] = shell(re.sub(r"<[^>]+>", "", title) + " · Perfect'OS", "onboarding",
                '<div class="doc-layout"><aside>%s</aside><article class="doc">%s%s%s</article></div>'
                % (toc(conv.headings), course_pads(n, len(modules), [m.stem for m in modules]), body, pager))

    for path in list(files):
        if path.startswith("/docs/"):
            files[path] = files[path].replace('<div class="doc-layout"><aside>', '<div class="doc-layout"><aside>' + search_form(), 1)
    files["/docs/manual"] = files["/docs/manual"].replace('<div class="lead">', search_form() + '<div class="lead">', 1)
    files["/docs/search"] = search_page()
    files["/docs/search.json"] = search_index(files)
    return qs, parts


def main():
    global MANUAL, L, LANG
    out_path = Path(sys.argv[1])
    files, images = {}, set()

    files["/files"] = shell(L["files"] + " · Perfect'OS", "files", (STATIC / "files.html").read_text(encoding="utf-8"))
    files["/modules"] = modules_page()
    files["/modules-words.js"] = (STATIC / "modules-words.js").read_text(encoding="utf-8")
    files["/modules.js"] = (STATIC / "modules.js").read_text(encoding="utf-8")
    files["/app.css"] = (STATIC / "app.css").read_text(encoding="utf-8")
    files["/app.js"] = (STATIC / "app.js").read_text(encoding="utf-8")
    files["/beattrain.js"] = (STATIC / "beattrain.js").read_text(encoding="utf-8")
    # Perfect'OS: Beat-Train, the MPC's pads as drums (beattrain.html); its words follow <html lang>, a page each language
    files["/beattrain"] = shell("Beat-Train · Perfect'OS", "beattrain", (STATIC / "beattrain.html").read_text(encoding="utf-8"))
    # Perfect'OS: Song to Kit, a song made into stems and a drum kit on the MPC (songkit.html)
    files["/songkit.js"] = (STATIC / "songkit.js").read_text(encoding="utf-8")
    files["/start.js"] = (STATIC / "start.js").read_text(encoding="utf-8")  # Perfect'OS: the home page's Démarrer
    files["/docsearch.js"] = (STATIC / "docsearch.js").read_text(encoding="utf-8")  # Perfect'OS: search in the docs
    # the stem separator in the page's workers (tools/stems/wasm/build.sh makes stems-engine.js, its WebAssembly inside)
    files["/stems-engine.js"] = (STATIC / "stems-engine.js").read_text(encoding="utf-8")
    files["/stems-worker.js"] = (STATIC / "stems-worker.js").read_text(encoding="utf-8")
    files["/songkit"] = shell("Morceau → Kit · Perfect'OS", "songkit", (STATIC / "songkit.html").read_text(encoding="utf-8"))

    qs, parts = build_docs(files, images)

    # The device page, with the docs' contents on its Learn cards.
    steps = "".join("<li>%s</li>" % re.sub(r"^\d+\.\s*", "", re.sub(r"<[^>]+>", "", t)) for lvl, t, a in qs.headings if lvl == 2 and re.match(r"\d+\.", t))
    names = "".join("<li>%s</li>" % html.escape(t) for _, t, _ in parts)
    files["/"] = shell("Perfect'OS", "device", (STATIC / "device.html").read_text(encoding="utf-8")
                       .replace("{{quickstart_steps}}", steps).replace("{{chapter_names}}", names)
                       .replace("{{chapter_count}}", str(len(parts))))

    # Perfect'OS: the same pages in English, under /en (the English guide in docs/), the list of flags at the top switches.
    if FRENCH:
        MANUAL, L, LANG = DOCS, L_EN, "en"
        english = {}
        qs_en, parts_en = build_docs(english, images)
        steps = "".join("<li>%s</li>" % re.sub(r"^\d+\.\s*", "", re.sub(r"<[^>]+>", "", t)) for lvl, t, a in qs_en.headings if lvl == 2 and re.match(r"\d+\.", t))
        names = "".join("<li>%s</li>" % html.escape(t) for _, t, _ in parts_en)
        steps_en, names_en = steps, names
        english["/"] = shell("Perfect'OS", "device", to_english((STATIC / "device.html").read_text(encoding="utf-8"))
                             .replace("{{quickstart_steps}}", steps).replace("{{chapter_names}}", names)
                             .replace("{{chapter_count}}", str(len(parts_en))))
        english["/files"] = shell("Files · Perfect'OS", "files", to_english((STATIC / "files.html").read_text(encoding="utf-8")))
        english["/modules"] = modules_page()
        english["/beattrain"] = shell("Beat-Train · Perfect'OS", "beattrain", (STATIC / "beattrain.html").read_text(encoding="utf-8"))
        english["/songkit"] = shell("Song → Kit · Perfect'OS", "songkit", (STATIC / "songkit.html").read_text(encoding="utf-8"))
        for path, page in english.items():
            page = page.replace('href="/docs/', 'href="/en/docs/').replace('href="/en/docs/premiers-pas', 'href="/en/docs/quickstart')
            page = page.replace('action="/docs/search"', 'action="/en/docs/search"')
            if path == "/docs/search.json":  # its links, the English pages'
                page = page.replace('"/docs/', '"/en/docs/')
            files["/en" + (path if path != "/" else "")] = page
        # The other languages: the device and files pages in their words, the manual theirs (docs/<language>), else the English one.
        for language in ("de", "it", "es", "pl", "zh", "ja", "ko", "nl", "ru", "uk", "pt"):
            LANG = language
            own = {}
            steps, names = steps_en, names_en
            if translated(language):
                MANUAL, L = DOCS / language, MANUAL_WORDS[language]
                qs_own, parts_own = build_docs(own, images)
                steps = "".join("<li>%s</li>" % re.sub(r"^\d+\.\s*", "", re.sub(r"<[^>]+>", "", t)) for lvl, t, a in qs_own.headings if lvl == 2 and re.match(r"\d+\.", t))
                names = "".join("<li>%s</li>" % html.escape(t) for _, t, _ in parts_own)
            own["/"] = shell("Perfect'OS", "device", from_english(to_english((STATIC / "device.html").read_text(encoding="utf-8"))
                             .replace("{{quickstart_steps}}", steps).replace("{{chapter_names}}", names)
                             .replace("{{chapter_count}}", str(len(parts_en))), language))
            own["/files"] = shell("Perfect'OS", "files", from_english(to_english((STATIC / "files.html").read_text(encoding="utf-8")), language))
            own["/modules"] = modules_page()
            own["/beattrain"] = shell("Beat-Train · Perfect'OS", "beattrain", (STATIC / "beattrain.html").read_text(encoding="utf-8"))
            own["/songkit"] = shell(SONGKIT_TAB[language] + " · Perfect'OS", "songkit", (STATIC / "songkit.html").read_text(encoding="utf-8"))
            for path, page in own.items():
                if path == "/docs/search.json":  # its links, this language's
                    page = page.replace('"/docs/', '"/%s/docs/' % language)
                elif translated(language):
                    page = page.replace('href="/docs/premiers-pas"', 'href="/docs/quickstart"').replace('href="/docs/', 'href="/%s/docs/' % language).replace('action="/docs/search"', 'action="/%s/docs/search"' % language)
                files["/" + language + (path if path != "/" else "")] = page

    # The wordmark at 4 screen pixels to each of its own: shown at 1 CSS pixel to each (34 px high), it lands on whole
    # device pixels at 1x, 2x and 4x, and image-rendering: pixelated keeps every block square at 3x.
    # Perfect'OS's wordmark (release/sampleboot/make_branding.py cuts it out), as drawn: 1 CSS pixel each.
    files["/logo.png"] = (DOCS / "images/perfectos-wordmark.png").read_bytes()

    for rel in sorted(images):
        files["/img/" + rel] = (DOCS / "images" / rel).read_bytes()

    blob = bytearray(b"MLWB")
    for path, data in files.items():
        if isinstance(data, str):
            data = data.encode()
        suffix = Path(path).suffix
        kind = TYPES.get(suffix, TYPES[".html"])
        for part in (path.encode(), kind.encode(), data):
            blob += struct.pack("<I", len(part)) + part
    out_path.write_bytes(blob)
    print("web bundle: %d files, %.1f MB" % (len(files), len(blob) / 1e6))


if __name__ == "__main__":
    main()
