// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: search in the docs (/docs/search, /<language>/docs/search). The index, /docs/search.json (tools/web_bundle.py),
// is a line per section of every doc page: [address, page, heading, text]. Every word typed must be in the section;
// accents and case do not count. The results follow the typing, best first, the words lit in a bit of the text.
(() => {
  const input = document.getElementById("ds-q");
  const list = document.getElementById("ds-results");
  const count = document.getElementById("ds-count");
  if (!input || !list) return;
  const french = document.documentElement.lang === "fr";
  const index = (/^\/[a-z]{2}(?=\/docs\/)/.exec(location.pathname) || [""])[0] + "/docs/search.json";
  const OWN = {
    de: ["Nichts gefunden. Versuch ein anderes Wort (zum Beispiel: Tempo, MIDI).", "1 Treffer", n => n + " Treffer", "Wird geladen…"],
    it: ["Nessun risultato. Prova un'altra parola (per esempio: tempo, MIDI).", "1 risultato", n => n + " risultati", "Caricamento…"],
    es: ["No se encontró nada. Prueba otra palabra (por ejemplo: tempo, MIDI).", "1 resultado", n => n + " resultados", "Cargando…"],
    pl: ["Nic nie znaleziono. Spróbuj innego słowa (na przykład: tempo, MIDI).", "1 wynik", n => "Wyniki: " + n, "Wczytywanie…"],
    zh: ["没有找到。换一个词试试（例如：速度、MIDI）。", "1 个结果", n => n + " 个结果", "加载中…"],
    ja: ["見つかりません。別の言葉で試してください（例：テンポ、MIDI）。", "1 件", n => n + " 件", "読み込み中…"],
    ko: ["결과가 없어요. 다른 단어로 찾아보세요(예: 템포, MIDI).", "결과 1개", n => "결과 " + n + "개", "불러오는 중…"],
    nl: ["Niets gevonden. Probeer een ander woord (bijvoorbeeld: tempo, MIDI).", "1 resultaat", n => n + " resultaten", "Laden…"],
    ru: ["Ничего не найдено. Попробуйте другое слово (например: tempo, MIDI).", "1 результат", n => "Результатов: " + n, "Загрузка…"],
    uk: ["Нічого не знайдено. Спробуйте інше слово (наприклад: tempo, MIDI).", "1 результат", n => "Результатів: " + n, "Завантаження…"],
    pt: ["Nada encontrado. Experimenta outra palavra (por exemplo: tempo, MIDI).", "1 resultado", n => n + " resultados", "A carregar…"],
  }[document.documentElement.lang];
  const WORDS = OWN ? { none: OWN[0], one: OWN[1], many: OWN[2], wait: OWN[3] } : french
    ? { none: "Rien trouvé. Essaie un autre mot (par exemple : effacer, enregistrer, tempo).", one: "1 résultat", many: n => n + " résultats", wait: "Chargement…" }
    : { none: "Nothing found. Try another word (for example: erase, save, tempo).", one: "1 result", many: n => n + " results", wait: "Loading…" };
  // Synonyms a beginner might type: each word also finds the others.
  const SAME = [
    ["supprimer", "effacer", "erase", "delete", "retirer", "enlever"],
    ["enregistrer", "sauvegarder", "save"],
    ["ouvrir", "charger", "load", "open"],
    ["delete", "erase", "remove"],
  ];

  // Little words a question carries ("comment supprimer un projet ?"): not looked for.
  const SMALL = new Set(("un une le la les de des du d l au aux et ou en sur dans pour par avec mon ma mes ce cet cette "
    + "comment quoi est je on faire fait peut "
    + "a an the of to in on for with how do does can my is it").split(" "));

  // Lower case without accents, and for each of its characters where it came from in the text.
  function fold(text) {
    let out = "";
    const from = [];
    for (let i = 0; i < text.length; i++) {
      const c = text[i].normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
      out += c;
      for (let k = 0; k < c.length; k++) from.push(i);
    }
    return { out, from };
  }
  const escape = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  let entries = null;
  fetch(index).then(r => r.json()).then(data => {
    entries = data.map(([url, page, heading, text]) => ({ url, page, heading, text,
      h: fold(heading).out, p: fold(page).out, t: fold(text) }));
    show();
  }).catch(() => { count.textContent = "–"; });

  function alternatives(word) {
    const group = SAME.find(g => g.includes(word));
    return group ? group : [word];
  }

  function show() {
    const query = input.value.trim();
    const url = new URL(location.href);
    if (query) url.searchParams.set("q", query); else url.searchParams.delete("q");
    history.replaceState(null, "", url);
    list.textContent = "";
    if (!query) { count.textContent = ""; return; }
    if (!entries) { count.textContent = WORDS.wait; return; }
    const words = fold(query).out.split(/[^\p{L}\p{N}]+/u).filter(w => (w.length > 1 || /[\d\u3040-\u9fff\uac00-\ud7a3]/.test(w)) && !SMALL.has(w));
    if (!words.length) { count.textContent = ""; return; }
    const found = [];
    for (const e of entries) {
      let score = 0;
      const lit = [];
      let ok = true;
      for (const w of words) {
        let best = 0;
        for (const a of alternatives(w)) {
          let s = 0;
          if (e.h.includes(a)) s += 12;
          if (e.p.includes(a)) s += 4;
          let at = e.t.out.indexOf(a), n = 0;
          while (at >= 0 && n < 8) { n++; at = e.t.out.indexOf(a, at + a.length); }
          s += n;
          if (s) lit.push(a);
          best = Math.max(best, s);
        }
        if (!best) { ok = false; break; }
        score += best;
      }
      if (ok) found.push({ e, score, lit });
    }
    found.sort((a, b) => b.score - a.score);
    count.textContent = !found.length ? WORDS.none : found.length === 1 ? WORDS.one : WORDS.many(found.length);
    for (const { e, lit } of found.slice(0, 40)) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = e.url;
      a.innerHTML = '<span class="ds-page">' + escape(e.page) + "</span>"
        + '<span class="ds-head">' + mark(e.heading, fold(e.heading), lit) + "</span>"
        + '<span class="ds-text">' + snippet(e, lit) + "</span>";
      li.appendChild(a);
      list.appendChild(li);
    }
  }

  // The text's words lit: <mark> around each place a searched word starts.
  function mark(text, folded, lit, start = 0, end = text.length) {
    const on = new Array(end - start).fill(false);
    for (const w of lit) {
      let at = folded.out.indexOf(w);
      while (at >= 0) {
        const a = folded.from[at], b = folded.from[at + w.length - 1];
        for (let i = Math.max(a, start); i <= Math.min(b, end - 1); i++) on[i - start] = true;
        at = folded.out.indexOf(w, at + w.length);
      }
    }
    let out = "", open = false;
    for (let i = start; i < end; i++) {
      if (on[i - start] && !open) { out += "<mark>"; open = true; }
      if (!on[i - start] && open) { out += "</mark>"; open = false; }
      out += escape(text[i]);
    }
    return out + (open ? "</mark>" : "");
  }

  // About 200 characters of the section's text around the first word found there.
  function snippet(e, lit) {
    const text = e.text;
    if (!text) return "";
    let first = -1;
    for (const w of lit) {
      const at = e.t.out.indexOf(w);
      if (at >= 0 && (first < 0 || e.t.from[at] < first)) first = e.t.from[at];
    }
    let start = Math.max(0, (first < 0 ? 0 : first) - 70);
    if (start > 0) { const space = text.indexOf(" ", start); if (space >= 0 && space < start + 20) start = space + 1; }
    let end = Math.min(text.length, start + 200);
    if (end < text.length) { const space = text.lastIndexOf(" ", end); if (space > start + 120) end = space; }
    return (start > 0 ? "… " : "") + mark(text, e.t, lit, start, end) + (end < text.length ? " …" : "");
  }

  input.value = new URLSearchParams(location.search).get("q") || "";
  input.addEventListener("input", show);
  input.form.addEventListener("submit", ev => { ev.preventDefault(); show(); });
  show();
})();
