// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: Démarrer, the home page's way in for beginners (device.html #start): three cards (Beat-Train, Song to
// Kit, learning) and the project open on the MPC, with New, Save and Open (GET /project, POST /project/new, /save,
// /open?path=). When the project has unsaved changes the page asks first: save it, leave it, or cancel.
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("start");
  if (!box) return;
  const lang = document.documentElement.lang || "fr";
  const WORDS = {
    en: {"Démarrer": "Start", "Jouer de la batterie": "Play the drums", "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: the notes scroll, you strike the pads",
      "Un kit depuis un morceau": "A kit from a song", "Morceau → Kit : stems, kit de 16 pads et partition": "Song → Kit: stems, a 16-pad kit and a chart",
      "Apprendre": "Learn", "Premiers pas : la machine en 9 étapes": "Quickstart and the one-page sheet", "Fiche d'une page": "One-page sheet",
      "Projet sur la MPC": "Project on the MPC", "Nouveau projet": "New project", "Enregistrer": "Save", "Ouvrir…": "Open…", "Ouvrir": "Open", "Annuler": "Cancel",
      "sans nom": "untitled", "changements non enregistrés": "unsaved changes", "enregistré": "saved", "pas encore enregistré": "not saved yet",
      "Le projet en cours a des changements non enregistrés :": "The current project has unsaved changes:", "Enregistrer d'abord": "Save first",
      "Continuer sans enregistrer": "Go on without saving", "Aucun projet sur la carte.": "No project on the card.", "Le MPC ne répond pas.": "The MPC does not answer.",
      "Fait. Regarde l'écran du MPC.": "Done. Look at the MPC's screen.", "Échec": "Failed"},
    de: {"Démarrer": "Loslegen", "Jouer de la batterie": "Schlagzeug spielen", "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: die Noten laufen, du schlägst die Pads",
      "Un kit depuis un morceau": "Ein Kit aus einem Song", "Morceau → Kit : stems, kit de 16 pads et partition": "Song → Kit: Stems, ein 16-Pad-Kit und Noten",
      "Apprendre": "Lernen", "Premiers pas : la machine en 9 étapes": "Schnellstart und die Übersicht auf einer Seite", "Fiche d'une page": "Übersicht",
      "Projet sur la MPC": "Projekt auf dem MPC", "Nouveau projet": "Neues Projekt", "Enregistrer": "Speichern", "Ouvrir…": "Öffnen…", "Ouvrir": "Öffnen", "Annuler": "Abbrechen",
      "sans nom": "ohne Namen", "changements non enregistrés": "ungespeicherte Änderungen", "enregistré": "gespeichert", "pas encore enregistré": "noch nicht gespeichert",
      "Le projet en cours a des changements non enregistrés :": "Das aktuelle Projekt hat ungespeicherte Änderungen:", "Enregistrer d'abord": "Erst speichern",
      "Continuer sans enregistrer": "Ohne Speichern weiter", "Aucun projet sur la carte.": "Kein Projekt auf der Karte.", "Le MPC ne répond pas.": "Der MPC antwortet nicht.",
      "Fait. Regarde l'écran du MPC.": "Erledigt. Schau auf den Bildschirm des MPC.", "Échec": "Fehler"},
    it: {"Démarrer": "Inizia", "Jouer de la batterie": "Suona la batteria", "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: le note scorrono, tu colpisci i pad",
      "Un kit depuis un morceau": "Un kit da un brano", "Morceau → Kit : stems, kit de 16 pads et partition": "Brano → Kit: stem, un kit di 16 pad e uno spartito",
      "Apprendre": "Impara", "Premiers pas : la machine en 9 étapes": "Avvio rapido e il foglio di una pagina", "Fiche d'une page": "Foglio riassuntivo",
      "Projet sur la MPC": "Progetto sul MPC", "Nouveau projet": "Nuovo progetto", "Enregistrer": "Salva", "Ouvrir…": "Apri…", "Ouvrir": "Apri", "Annuler": "Annulla",
      "sans nom": "senza nome", "changements non enregistrés": "modifiche non salvate", "enregistré": "salvato", "pas encore enregistré": "non ancora salvato",
      "Le projet en cours a des changements non enregistrés :": "Il progetto attuale ha modifiche non salvate:", "Enregistrer d'abord": "Prima salva",
      "Continuer sans enregistrer": "Continua senza salvare", "Aucun projet sur la carte.": "Nessun progetto sulla scheda.", "Le MPC ne répond pas.": "Il MPC non risponde.",
      "Fait. Regarde l'écran du MPC.": "Fatto. Guarda lo schermo del MPC.", "Échec": "Errore"},
    es: {"Démarrer": "Empezar", "Jouer de la batterie": "Toca la batería", "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: las notas bajan, tú golpeas los pads",
      "Un kit depuis un morceau": "Un kit desde una canción", "Morceau → Kit : stems, kit de 16 pads et partition": "Canción → Kit: stems, un kit de 16 pads y una partitura",
      "Apprendre": "Aprender", "Premiers pas : la machine en 9 étapes": "Inicio rápido y la hoja de una página", "Fiche d'une page": "Hoja resumen",
      "Projet sur la MPC": "Proyecto en el MPC", "Nouveau projet": "Proyecto nuevo", "Enregistrer": "Guardar", "Ouvrir…": "Abrir…", "Ouvrir": "Abrir", "Annuler": "Cancelar",
      "sans nom": "sin nombre", "changements non enregistrés": "cambios sin guardar", "enregistré": "guardado", "pas encore enregistré": "aún sin guardar",
      "Le projet en cours a des changements non enregistrés :": "El proyecto actual tiene cambios sin guardar:", "Enregistrer d'abord": "Guardar antes",
      "Continuer sans enregistrer": "Seguir sin guardar", "Aucun projet sur la carte.": "No hay proyectos en la tarjeta.", "Le MPC ne répond pas.": "El MPC no responde.",
      "Fait. Regarde l'écran du MPC.": "Hecho. Mira la pantalla del MPC.", "Échec": "Error"},
  };
  const T = s => (WORDS[lang] && s in WORDS[lang]) ? WORDS[lang][s] : s;
  const en = lang === "fr" ? "" : "/en"; // the manual and the games' pages: French, else the English ones
  const learn = lang === "fr" ? "/docs/premiers-pas" : "/en/docs/quickstart";
  const card = (href, tone, title, line) =>
    '<a class="learn-card start-card" href="' + href + '" style="--tone:var(' + tone + ')"><span class="learn-title"></span><span class="aside"></span></a>';
  box.innerHTML = '<h2 class="label start-head"></h2><div class="learn start-cards">' +
    card(en + "/beattrain", "--coral") + card(en + "/songkit", "--mint") + card(learn, "--logo") + "</div>" +
    '<div class="panel start-project"><header><h2 class="label"></h2><span class="aside" id="start-state"></span></header>' +
    '<p class="start-name" id="start-name">–</p><div class="start-row"><button type="button" id="start-new"></button>' +
    '<button type="button" class="quiet" id="start-save"></button><button type="button" class="quiet" id="start-open"></button>' +
    '<a class="quiet" id="start-sheet"></a></div><p class="aside" id="start-word"></p></div>';
  box.querySelector(".start-head").textContent = T("Démarrer");
  const cards = box.querySelectorAll(".start-card");
  [["Jouer de la batterie", "Beat-Train : les notes défilent, tu tapes les pads"], ["Un kit depuis un morceau", "Morceau → Kit : stems, kit de 16 pads et partition"],
   ["Apprendre", "Premiers pas : la machine en 9 étapes"]].forEach(([t, l], n) => {
    cards[n].querySelector(".learn-title").textContent = T(t);
    cards[n].querySelector(".aside").textContent = T(l);
  });
  box.querySelector(".start-project .label").textContent = T("Projet sur la MPC");
  const $ = id => document.getElementById(id);
  $("start-new").textContent = T("Nouveau projet");
  $("start-save").textContent = T("Enregistrer");
  $("start-open").textContent = T("Ouvrir…");
  $("start-sheet").textContent = T("Fiche d'une page");
  $("start-sheet").href = en + "/docs/fiche";

  let project = {};
  async function refresh() {
    try {
      const r = await fetch("/project", {cache: "no-store"});
      if (!r.ok) throw new Error();
      project = await r.json();
      $("start-name").textContent = project.name || T("sans nom");
      $("start-state").textContent = project.dirty ? T("changements non enregistrés") : project.saved ? T("enregistré") : T("pas encore enregistré");
    } catch (e) { $("start-state").textContent = T("Le MPC ne répond pas."); }
  }
  // Save first, leave it, or cancel: "save", "nosave" or "".
  function askSave() {
    return new Promise(done => {
      const d = document.createElement("dialog");
      d.className = "sk-ask";
      d.innerHTML = "<p></p><p><b></b></p><div class='sk-ask-row'><button type='button' data-a='save'></button><button type='button' class='quiet' data-a='nosave'></button><button type='button' class='quiet' data-a=''></button></div>";
      d.querySelectorAll("p")[0].textContent = T("Le projet en cours a des changements non enregistrés :");
      d.querySelector("b").textContent = project.name || T("sans nom");
      const b = d.querySelectorAll("button");
      b[0].textContent = T("Enregistrer d'abord"); b[1].textContent = T("Continuer sans enregistrer"); b[2].textContent = T("Annuler");
      b.forEach(x => x.addEventListener("click", () => { d.close(); d.remove(); done(x.dataset.a); }));
      d.addEventListener("cancel", () => { d.remove(); done(""); });
      document.body.appendChild(d);
      d.showModal();
    });
  }
  async function send(path, careful) {
    await refresh();
    let save = false;
    if (careful && project.dirty) {
      const answer = await askSave();
      if (!answer) return;
      save = answer === "save";
    }
    const r = await fetch(path + (path.includes("?") ? "&" : "?") + "save=" + (save ? 1 : 0), {method: "POST", headers: {"X-Melodee": "1"}}).catch(() => null);
    if (!r || !r.ok) { const why = r ? ((await r.json().catch(() => ({}))).error || r.status) : T("Le MPC ne répond pas."); $("start-word").textContent = T("Échec") + " : " + why; return; }
    $("start-word").textContent = T("Fait. Regarde l'écran du MPC.");
    setTimeout(refresh, 1500);
  }
  $("start-new").addEventListener("click", () => send("/project/new", true));
  $("start-save").addEventListener("click", () => send("/project/save", false));
  $("start-open").addEventListener("click", async () => { // the card's PerfectOS/Projects, newest first, to pick one
    let entries = [];
    try { const r = await fetch("/list?path=" + encodeURIComponent("PerfectOS/Projects"), {cache: "no-store"}); if (r.ok) entries = ((await r.json()).entries || []).filter(e => !e.dir && /\.mldp$/i.test(e.name)); } catch (e) {}
    if (!entries.length) { $("start-word").textContent = T("Aucun projet sur la carte."); return; }
    entries.sort((a, b) => (b.time || 0) - (a.time || 0));
    const d = document.createElement("dialog");
    d.className = "sk-ask";
    d.innerHTML = "<p><b></b></p><select size='8' class='start-pick'></select><div class='sk-ask-row'><button type='button' data-a='open'></button><button type='button' class='quiet' data-a=''></button></div>";
    d.querySelector("b").textContent = T("Ouvrir");
    const pick = d.querySelector("select");
    for (const e of entries) { const o = document.createElement("option"); o.value = e.name; o.textContent = e.name.replace(/\.mldp$/i, ""); pick.appendChild(o); }
    pick.selectedIndex = 0;
    const b = d.querySelectorAll("button");
    b[0].textContent = T("Ouvrir"); b[1].textContent = T("Annuler");
    const choose = name => { d.close(); d.remove(); if (name) send("/project/open?path=" + encodeURIComponent("PerfectOS/Projects/" + name), true); };
    b[0].addEventListener("click", () => choose(pick.value));
    b[1].addEventListener("click", () => choose(""));
    pick.addEventListener("dblclick", () => choose(pick.value));
    d.addEventListener("cancel", () => d.remove());
    document.body.appendChild(d);
    d.showModal();
  });
  refresh();
  setInterval(refresh, 5000);
});
