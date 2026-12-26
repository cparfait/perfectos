// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
// The Get more tab's words in each language (src/melodee/web/static/modules-words.js), run between tests/page_document.js
// and modules.js: the table whole in every language, its patterns put back, the sentences the page and the MPC make, and
// the page itself worked in each language, a stand-in for the browser's MutationObserver watching: every word put in the
// language, what comes from the catalog left as it came, and nothing written twice.
"use strict";
let checks = 0, failed = 0;
const check = (ok, what) => { ++checks; if (!ok) { ++failed; print("FAIL " + what); } };
const {LANGS, WORDS, choose, translate} = modulesWords;
const HTML = read("src/melodee/web/static/modules.html"), SCRIPT = read("src/melodee/web/static/modules.js");
const el = id => document.getElementById(id);

// ---- The table

check(LANGS.join() === "fr,de,it,es,pl,zh,ja,ko,nl,ru,uk,pt", "the languages (" + LANGS + ")");
const marks = t => (t.replace(/^@\S+ /, "").match(/[#*~|]/g) || []).join("");
const sorted = t => [...t].sort().join("");
for (const [key, words] of Object.entries(WORDS)) {
  check(Array.isArray(words) && words.length === LANGS.length, "a word in each language: " + key);
  LANGS.forEach((lang, i) => {
    const word = words[i];
    check(typeof word === "string" && word.trim() === word.replace(/^ (?=\()/, "") && word !== "", lang + ": a word, no spaces around it: " + key);
    check(marks(word) === marks(key), lang + ": the same marks, in the same order: " + key + " (" + word + ")");
    // A full stop where the English has one (a reason is given one as it is shown).
    check(/\.$/.test(key) ? /[.。]$/.test(word) : !/。$/.test(word) && (!/\.$/.test(word) || /ago$/.test(key)), lang + ": ends as the English does: " + key + " (" + word + ")");
    if (["fr", "de", "it", "es", "pl", "nl", "pt"].includes(lang)) check(!/[\u0400-\u04ff\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/.test(word), lang + ": its own letters: " + key);
    if (lang === "ru" || lang === "uk") check(!/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/.test(word), lang + ": its own letters: " + key);
    if (lang === "ru") check(!/[іїєґ]/i.test(word), "ru: not Ukrainian: " + key);
    if (lang === "uk") check(!/[ыэъё]/i.test(word), "uk: not Russian: " + key);
    if (lang === "zh" || lang === "ko") check(!/[\u3040-\u30ff]/.test(word), lang + ": not Japanese: " + key);
  });
}

// ---- The sentences the page makes, and the MPC's reasons in them. [English, class of what holds it]

const SENTENCES = [
  "List up to date, checked just now", "Catalog up to date, checked 12 min ago", "Saved copy of the list, from 3 h ago",
  "Saved copy of the catalog, from 5 days ago", "Until then, this is the list as it was 40 min ago.", "Until then, this is the catalog as it was just now.",
  "Finding the latest Dexed", "Downloading Dexed", "Installing Dexed", "Updating Dexed", "Removing Dexed", "Saving a setting of Dexed", "1.3 of 3.4 MB",
  "Then: install Dexed, remove Poly, update all, check the list", "Then: install Dexed, install Poly, save a setting of Dexed, update all and 2 more",
  "Installed Dexed.", "Installed Dexed from the file.", "Removed Dexed.", "Plug-ins updated.", "Modules updated.",
  "Not installed: Dexed. The card was lent.", "Not installed: Dexed. Not enough room on the card: 120 MB needed, 64 MB free.",
  "Not installed: Dexed. The card is too full: Dexed needs 30 MB free.", "Not installed: Dexed. The download failed: no answer.",
  "Not installed: Dexed. Its download failed: Could not resolve host: github.com.", "Not installed: Dexed. Its download failed: the server answered 404.",
  "Not installed: Dexed. Dexed needs Poly, which did not install: the card was taken out.", "Not installed: poly-1.0.tar.gz. The card cannot be written: stopped.",
  "Not removed: Dexed. Dexed is needed by Poly: remove it first.", "Not removed: Dexed. Dexed is needed by Poly, Amp: remove those first.",
  "Not removed: Dexed. The card changed. Look again.", "Not removed: Dexed. No card: put one in (modules are kept on it).",
  "Not everything was updated. Dexed: the download failed: no answer; Poly: the card was lent.", "Not saved: Dexed. The card was lent.",
  "Dexed is installed, but its panel is missing: no answer.", "Dexed is installed, but its panel was not updated.",
  ["Dexed: Discogs Token saved. Dexed uses it from the next time it is loaded.", "note-words"],
  "The list could not be fetched: no answer.", "The catalog could not be fetched: Failed to connect to github.com port 443.",
  "The MPC refused it.", "The MPC stopped answering.", "The MPC is busy with other plug-ins: try again once the queue is done.",
  "The queue is full: try again once a job is done.", "The card is still being read: try again in a moment.",
  "The SD card is with the computer: take it back on the MPC first.", "No SD card in the MPC: modules are kept on the card, put one in first.",
  "Too big for a module: it is 80 MB, and a module is 64 MB at the most.", "Sending dexed.tar.gz…", "Sent. Installing dexed.tar.gz on the MPC.",
  "Update all (3)", "Nothing matches “dexed”.", "Every installed module is up to date.", "No plug-ins installed yet.",
  "Remove Dexed from the card?", "Remove Dexed from the card? You can install it again. Files you added stay.",
  "Remove Dexed from the card? You can install it again. Files you added go too.",
  "Poly needs it: remove Poly first.", "Poly, Amp need it: remove them first.", "Installs Poly, Amp first.", "Needed by Poly, Amp",
  "Runs only on Ableton Move: it takes over the Move's pads, steps and screen.", "Runs only on Ableton Move.",
  "Needs Schwung 1.12.0 or later; Perfect'OS carries Schwung 1.10.0.", "Used from the next time Dexed is loaded.",
  "Python 3.13 of its own: 24 MB more to download, about 80 MB on the card", ["1.1.0 out", "ver"], ["1.0.0 installed, 1.1.0 out", "dd"], ["1.9.0 or newer", "dd"], ["Synths, Drums", "dd"],
];
// Enough of English to know what was left of it, the names taken out.
const ENGLISH = new Set(("the and is are was were not with from your you it its of to in on be been has have this that them first again yet card which put "
  + "need needs needed remove removed removing installed installs install installing update updated saved save loaded checked ago now then files download downloading "
  + "failed answer answered network computer any every other all").split(" "));
const NAMES = /Perfect'OS|Ellic Studio|Schwung|Ableton Move|Discogs Token|Dexed|Crate Dig|Poly|GitHub|Python|Personal Hotspot|github\.com|nm-connection-editor|perfectos\.local|ncpa\.cpl|MPC Sample|Windows\+R/g;
// Words of a language that are English ones too.
const TOO = {de: "in download computer update", it: "in all download file computer", es: "has", pl: "to on", nl: "is in was download computer of update", pt: "download remove computador"};
const left = (text, lang) => text.replace(NAMES, "").toLowerCase().split(/[\s.,:;()…?!«»„“”"'’、。：，]+/)
  .find(word => ENGLISH.has(word) && !(TOO[lang] || "").split(" ").includes(word)) || "";

for (const lang of LANGS) {
  check(choose(lang), lang + ": chosen");
  for (const one of SENTENCES) {
    const [text, scope] = Array.isArray(one) ? one : [one, ""];
    const said = translate(text, scope ? [scope] : []);
    check((said !== text || /^Synths, /.test(text)) && !left(said, lang), lang + ": " + text + " => " + said + " [" + left(said, lang) + "]");
    for (const name of ["Dexed", "Poly", "Amp", "github.com", "dexed.tar.gz", "Drums"])
      check(said.split(name).length === text.split(name).length, lang + ": " + name + " kept: " + said);
    for (const n of text.match(/\d+(?:\.\d+)*/g) || []) check(said.includes(n), lang + ": " + n + " kept: " + said);
  }
}
choose("fr");
check(translate("Not installed: Dexed. The card was lent.") === "Pas installé : Dexed. La carte a été prêtée à l'ordinateur.", "French, whole (" + translate("Not installed: Dexed. The card was lent.") + ")");
check(translate("Then: install Effects, update all") === "Ensuite : installer Effects, tout mettre à jour", "a name that is a word of the table is kept (" + translate("Then: install Effects, update all") + ")");
check(translate(" a word of nobody's ") === " a word of nobody's ", "what is not in the table is left");
check(!choose("en") && translate("Try again") === "Try again", "English left as it is");

// ---- The page. Its own strings in modules.js that are whole sentences: each is in the table.

choose("fr");
for (const [, text] of SCRIPT.replace(/^\s*\/\/.*$/gm, "").matchAll(/"((?:[A-Z][^"\\]*[a-z][^"\\]* [^"\\]*[.…])|(?:No |Every |Search |Still )[^"\\]+)"/g))
  if (!/^[A-Za-z]+ $/.test(text)) check(translate(text) !== text || / $/.test(text), "in the table: " + text);

// A browser's MutationObserver, as far as it is used: what changes under what it watches, told once what runs is done.
// The stand-in's own ways to change a page are made to tell it.
let watchers = [], told = 0;
globalThis.MutationObserver = class {
  constructor(fn) { this.fn = fn; this.records = []; }
  observe(root) { this.root = root; watchers.push(this); }
  disconnect() { watchers = watchers.filter(w => w !== this); this.records = []; }
};
const changed = (target, record) => {
  for (const w of watchers) {
    if (!w.root.contains(target)) continue;
    if (!w.records.length) Promise.resolve().then(() => { const r = w.records; w.records = []; if (r.length) { ++told; w.fn(r); } });
    w.records.push(Object.assign({target, addedNodes: []}, record));
  }
};
const append = Element.prototype.append, setAttribute = Element.prototype.setAttribute;
let writes = 0;
Object.defineProperty(Text.prototype, "data", {
  get() { return this.words; },
  set(words) { this.words = words; if (this.parentElement) { ++writes; changed(this.parentElement, {type: "characterData", target: this}); } },
});
Element.prototype.append = function (...nodes) {
  const before = this.childNodes.length;
  append.apply(this, nodes);
  changed(this, {type: "childList", addedNodes: this.childNodes.slice(before)});
};
Element.prototype.setAttribute = function (name, value) {
  setAttribute.call(this, name, value);
  if (["placeholder", "aria-label", "title"].includes(name)) changed(this, {type: "attributes", attributeName: name});
};
// As in a browser, these are the attributes themselves.
for (const name of ["placeholder", "title"])
  Object.defineProperty(Element.prototype, name, {get() { return this.getAttribute(name) || ""; }, set(value) { this.setAttribute(name, value); }});

const thing = over => Object.assign({id: "dexed", name: "Effects", description: "Install the best of the synths", author: "Settings", type: "sound_generator",
  subcategory: "", repo: "someone/dexed", branch: "main", asset: "", min_host: "1.9.0", requires: "Optional: Settings of your own", tags: ["All", "Other"], needs: ["poly"], latest: "1.1.0",
  published: "2026-01-02T00:00:00Z", in_catalog: true, installed: false, installed_version: "", update: false, support: "yes", why_not: "", needed_by: [], python: null,
  again: "", settings: [], takes_all: false, size: 772880}, over);
const things = [thing(), thing({id: "poly", name: "Poly", installed: true, installed_version: "1.0.0", update: true, needed_by: ["amp"], python: {fetch: 24 << 20, card: 80 << 20},
                                settings: [{key: "token", label: "Save", help: "Settings", url: "https://example.com/modules", set: true}]}),
  thing({id: "amp", name: "Amp", type: "audio_fx", installed: true, installed_version: "1.1.0", again: "Its panel is missing"}),
  thing({id: "control", name: "Control", type: "tool", support: "move_only", why_not: "Move only: it takes over the Move's pads, steps and screen"}),
  thing({id: "air", name: "Air", support: "not_working", why_not: "it needs the AirPlay helper the Move has (Avahi), which the MPC doesn't have"})];
const stateOf = over => Object.assign({lent: false, catalog: {live: true, at: 1765000000, age: 600, error: ""}, network: {state: "online", why: ""}, card: "/card",
  job: null, queue: [], last: null, host_version: "1.10.0", taxonomy: null, modules: things, upload: {most: 64 << 20, refused: ""}}, over);
let mpc = stateOf();
answer = r => r.method === "POST" ? [409, {error: "The MPC is busy with other modules: try again once the queue is done"}] : [200, mpc];

const CATALOG = ["name", "author", "mod-desc", "sub-name"];
const holds = e => typeof e.className === "string" ? e.className.split(/\s+/) : [];
// What the page says now, each text and attribute with its place; the catalog's own words apart.
function said(e, out = []) {
  if (e.nodeType === 3) return out;
  if (["SVG", "CODE", "KBD"].includes(e.tagName) || holds(e).some(c => CATALOG.includes(c)) || (e.tagName === "LABEL" && e.htmlFor)) return out;
  for (const name of ["placeholder", "aria-label", "title"]) if (e.getAttribute(name)) out.push(e.getAttribute(name));
  if (e.tagName === "DIV" && e.childNodes.length === 2 && e.childNodes[0].tagName === "DT" && ["Tags", "Author"].some(t => WORDS[t].includes(e.childNodes[0].textContent))) return out;
  for (const c of e.childNodes) c.nodeType === 3 ? out.push(c.data) : said(c, out);
  return out;
}

// Both scripts begun again, as a page loaded anew: nothing of the last one asks or listens any more.
const PAGE = read("src/melodee/web/static/modules-words.js");
function fresh() {
  timers.clear();
  watchers = [];
  document.listeners = {};
  (0, eval)(PAGE);
  (0, eval)(SCRIPT);
}

(async () => {
  document.dispatchEvent({type: "DOMContentLoaded"}); // no page yet: neither script minds
  for (const lang of LANGS) {
    document.documentElement.lang = lang;
    sessionStorage.clear();
    localStorage.setItem("melodee.more", "schwung");
    page(HTML);
    mpc = stateOf();
    fresh();
    document.dispatchEvent({type: "DOMContentLoaded"});
    await settle();
    const english = where => {
      for (const text of said(el("modules"))) {
        const word = left(text.replace(/Optional|Settings of your own\.?|AirPlay|Avahi|USB HOST|Control|Effects|Air\b/g, ""), lang);
        if (word && !/^\s*Save\s*$|^Settings/.test(text)) check(false, lang + ", " + where + ": English left: " + text + " [" + word + "]");
        else ++checks;
      }
    };
    check(el("modules").querySelector("h1").textContent === WORDS["Get more"][LANGS.indexOf(lang)], lang + ": the page's name");
    for (const b of document.querySelectorAll("li.mod .more")) b.click();
    await settle();
    english("the list");
    const row = id => [...document.querySelectorAll("li.mod")].find(li => li.querySelector(".name").textContent === id);
    check(!!row("Effects") && row("Effects").querySelector(".author").textContent === "Settings"
          && row("Effects").querySelector(".mod-desc").textContent === "Install the best of the synths", lang + ": the catalog's words as they came");
    const details = row("Effects").querySelector(".mod-more").textContent;
    check(details.includes("All, Other") && details.includes("Poly"), lang + ": tags and names as they came (" + details + ")");
    check(row("Poly").querySelector(".setting label").textContent === "Save", lang + ": a setting's own label as it came");
    const [help] = [...document.querySelectorAll(".mod-settings a")];
    check(help.href === "https://example.com/modules", lang + ": another site's link as it is");
    const folder = row("Poly").querySelector(".needs a").href;
    check(folder.startsWith(lang === "fr" ? "/files#" : "/" + lang + "/files#"), lang + ": the Files page in the language (" + folder + ")");

    // The lines in pieces: each whole, and its pieces where they were.
    for (const [key, words] of Object.entries(WORDS)) {
      if (!key.includes("|")) continue;
      const whole = words[LANGS.indexOf(lang)].replace(/\|/g, "");
      check([...document.querySelectorAll("li"), ...document.querySelectorAll("p")].some(e => e.textContent === whole), lang + ": the line " + whole);
    }

    // The same again and again: written once, and the focus's words left alone.
    const before = document.writes, wrote = writes, polls = told;
    await advance(30000);
    check(document.writes === before && writes === wrote && told === polls, lang + ": nothing written again by polls that change nothing");
    mpc = stateOf({job: {do: "install", id: "dexed", step: "download", done: 1 << 20, total: 4 << 20}, queue: [{do: "remove", id: "amp"}, {do: "update_all", id: ""}]});
    await advance(10000);
    english("a job");
    const [node] = el("job-words").childNodes, size = el("job-size").textContent;
    mpc = Object.assign({}, mpc, {job: Object.assign({}, mpc.job, {done: 2 << 20})});
    await advance(2000);
    check(el("job-words").childNodes[0] === node && el("job-size").textContent !== size, lang + ": the job's words not written (nor read out) again as its size grows");
    check(told - polls < 200, lang + ": no loop (" + (told - polls) + ")");

    for (const [where, over] of Object.entries({
      "offline": {catalog: {live: false, at: 1765000000, age: 600, error: "The catalog could not be fetched: no answer"}, network: {state: "offline", why: ""}},
      "no catalog": {catalog: {live: false, at: 0, age: -1, error: "The catalog could not be fetched: the server answered 500"}, modules: []},
      "the card lent": {lent: true, card: ""}, "no card": {card: ""},
      "a failure": {last: {do: "install", id: "dexed", ok: false, why: "the card was lent"}},
      "nothing": {modules: []}})) {
      mpc = stateOf(over);
      await advance(10000);
      english(where);
    }
    mpc = stateOf();
    await advance(10000);
    row("Poly").querySelector(".rm").click();
    row("Effects").querySelector(".go").click();
    await settle();
    english("a refusal");
    check(!el("last").hidden && el("last-words").textContent === modulesWords.translate("The MPC is busy with other modules: try again once the queue is done."), lang + ": the MPC's refusal (" + el("last-words").textContent + ")");
    el("search").value = "zzz";
    el("search").dispatchEvent({type: "input"});
    await settle();
    check(!el("none-found").hidden && /zzz/.test(el("none-found").textContent), lang + ": what was typed as it was");
    english("a search");
    const input = el("file-input");
    input.files = [{name: "notes.txt", size: 10}];
    input.dispatchEvent({type: "change"});
    await settle();
    english("a file refused");
    document.querySelector('[data-source="ellic"]').click();
    await settle();
    english("Ellic Studio's side");
  }
  // English: nothing watched, nothing changed.
  document.documentElement.lang = "en";
  page(HTML);
  fresh();
  document.dispatchEvent({type: "DOMContentLoaded"});
  await settle();
  check(watchers.length === 0 && el("modules").querySelector("h1").textContent === "Get more", "English left as it is");

  print("modules words: " + checks + " checks, " + failed + " failed");
})().catch(e => { print("FAIL threw: " + e + "\n" + (e && e.stack)); print("modules words: threw"); });
