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
    pl: {"Démarrer": "Zacznij", "Jouer de la batterie": "Graj na perkusji",
      "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: nuty się przewijają, a Ty uderzasz w pady", "Un kit depuis un morceau": "Kit z utworu",
      "Morceau → Kit : stems, kit de 16 pads et partition": "Song → Kit: stemy, kit z 16 padami i partytura", "Apprendre": "Nauka",
      "Premiers pas : la machine en 9 étapes": "Szybki start i ściąga na jednej stronie", "Fiche d'une page": "Ściąga", "Projet sur la MPC": "Projekt na MPC",
      "Nouveau projet": "Nowy projekt", "Enregistrer": "Zapisz", "Ouvrir…": "Otwórz…", "Ouvrir": "Otwórz", "Annuler": "Anuluj", "sans nom": "bez nazwy",
      "changements non enregistrés": "niezapisane zmiany", "enregistré": "zapisano", "pas encore enregistré": "jeszcze nie zapisano",
      "Le projet en cours a des changements non enregistrés :": "Bieżący projekt ma niezapisane zmiany:", "Enregistrer d'abord": "Najpierw zapisz",
      "Continuer sans enregistrer": "Kontynuuj bez zapisywania", "Aucun projet sur la carte.": "Brak projektów na karcie.", "Le MPC ne répond pas.": "MPC nie odpowiada.",
      "Fait. Regarde l'écran du MPC.": "Gotowe. Spójrz na ekran MPC.", "Échec": "Błąd"},
    zh: {"Démarrer": "开始", "Jouer de la batterie": "打鼓", "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train：音符滚动，你来敲 Pad",
      "Un kit depuis un morceau": "用歌曲制作鼓组", "Morceau → Kit : stems, kit de 16 pads et partition": "Song → Kit：分轨、16 个 Pad 的鼓组和鼓谱", "Apprendre": "学习",
      "Premiers pas : la machine en 9 étapes": "快速入门和单页速查表", "Fiche d'une page": "速查表", "Projet sur la MPC": "MPC 上的工程", "Nouveau projet": "新建工程", "Enregistrer": "保存",
      "Ouvrir…": "打开…", "Ouvrir": "打开", "Annuler": "取消", "sans nom": "未命名", "changements non enregistrés": "有未保存的更改", "enregistré": "已保存", "pas encore enregistré": "尚未保存",
      "Le projet en cours a des changements non enregistrés :": "当前工程有未保存的更改：", "Enregistrer d'abord": "先保存", "Continuer sans enregistrer": "不保存并继续",
      "Aucun projet sur la carte.": "卡上没有工程。", "Le MPC ne répond pas.": "MPC 没有响应。", "Fait. Regarde l'écran du MPC.": "完成。请看 MPC 的屏幕。", "Échec": "失败"},
    ja: {"Démarrer": "はじめる", "Jouer de la batterie": "ドラムを演奏", "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: 流れてくるノートに合わせてパッドを叩く",
      "Un kit depuis un morceau": "曲からキットを作る", "Morceau → Kit : stems, kit de 16 pads et partition": "Song → Kit: ステム、16パッドのキット、譜面", "Apprendre": "学ぶ",
      "Premiers pas : la machine en 9 étapes": "クイックスタートと1ページの早見表", "Fiche d'une page": "早見表", "Projet sur la MPC": "MPCのプロジェクト", "Nouveau projet": "新規プロジェクト",
      "Enregistrer": "保存", "Ouvrir…": "開く…", "Ouvrir": "開く", "Annuler": "キャンセル", "sans nom": "名称未設定", "changements non enregistrés": "未保存の変更あり", "enregistré": "保存済み",
      "pas encore enregistré": "まだ保存されていません", "Le projet en cours a des changements non enregistrés :": "現在のプロジェクトに未保存の変更があります:", "Enregistrer d'abord": "先に保存",
      "Continuer sans enregistrer": "保存せずに続行", "Aucun projet sur la carte.": "カードにプロジェクトがありません。", "Le MPC ne répond pas.": "MPCが応答しません。",
      "Fait. Regarde l'écran du MPC.": "完了しました。MPCの画面を見てください。", "Échec": "失敗"},
    ko: {"Démarrer": "시작하기", "Jouer de la batterie": "드럼 연주", "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: 흘러오는 노트에 맞춰 패드를 치세요",
      "Un kit depuis un morceau": "곡으로 킷 만들기", "Morceau → Kit : stems, kit de 16 pads et partition": "Song → Kit: 스템, 16패드 킷, 악보", "Apprendre": "배우기",
      "Premiers pas : la machine en 9 étapes": "빠른 시작과 한 페이지 요약표", "Fiche d'une page": "요약표", "Projet sur la MPC": "MPC의 프로젝트", "Nouveau projet": "새 프로젝트",
      "Enregistrer": "저장", "Ouvrir…": "열기…", "Ouvrir": "열기", "Annuler": "취소", "sans nom": "제목 없음", "changements non enregistrés": "저장되지 않은 변경 사항", "enregistré": "저장됨",
      "pas encore enregistré": "아직 저장되지 않음", "Le projet en cours a des changements non enregistrés :": "현재 프로젝트에 저장되지 않은 변경 사항이 있습니다:", "Enregistrer d'abord": "먼저 저장",
      "Continuer sans enregistrer": "저장하지 않고 계속", "Aucun projet sur la carte.": "카드에 프로젝트가 없습니다.", "Le MPC ne répond pas.": "MPC가 응답하지 않습니다.",
      "Fait. Regarde l'écran du MPC.": "완료. MPC 화면을 확인하세요.", "Échec": "실패"},
    nl: {"Démarrer": "Beginnen", "Jouer de la batterie": "Drummen",
      "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: de noten lopen voorbij, jij slaat op de pads",
      "Un kit depuis un morceau": "Een kit uit een nummer",
      "Morceau → Kit : stems, kit de 16 pads et partition": "Nummer → Kit: stems, een kit van 16 pads en een partituur", "Apprendre": "Leren",
      "Premiers pas : la machine en 9 étapes": "Snelstart en het overzicht op één pagina", "Fiche d'une page": "Overzicht op één pagina",
      "Projet sur la MPC": "Project op de MPC", "Nouveau projet": "Nieuw project", "Enregistrer": "Opslaan", "Ouvrir…": "Openen…", "Ouvrir": "Openen",
      "Annuler": "Annuleren", "sans nom": "naamloos", "changements non enregistrés": "niet-opgeslagen wijzigingen", "enregistré": "opgeslagen",
      "pas encore enregistré": "nog niet opgeslagen", "Le projet en cours a des changements non enregistrés :": "Het huidige project heeft niet-opgeslagen wijzigingen:",
      "Enregistrer d'abord": "Eerst opslaan", "Continuer sans enregistrer": "Doorgaan zonder opslaan", "Aucun projet sur la carte.": "Geen project op de kaart.",
      "Le MPC ne répond pas.": "De MPC reageert niet.", "Fait. Regarde l'écran du MPC.": "Klaar. Kijk op het scherm van de MPC.", "Échec": "Mislukt"},
    ru: {"Démarrer": "Начать", "Jouer de la batterie": "Играть на барабанах",
      "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: ноты бегут, вы бьёте по пэдам", "Un kit depuis un morceau": "Кит из трека",
      "Morceau → Kit : stems, kit de 16 pads et partition": "Трек → Кит: стемы, кит из 16 пэдов и партитура", "Apprendre": "Учиться",
      "Premiers pas : la machine en 9 étapes": "Быстрый старт и памятка на одну страницу", "Fiche d'une page": "Памятка на одну страницу",
      "Projet sur la MPC": "Проект на MPC", "Nouveau projet": "Новый проект", "Enregistrer": "Сохранить", "Ouvrir…": "Открыть…", "Ouvrir": "Открыть", "Annuler": "Отмена",
      "sans nom": "без названия", "changements non enregistrés": "есть несохранённые изменения", "enregistré": "сохранён", "pas encore enregistré": "ещё не сохранён",
      "Le projet en cours a des changements non enregistrés :": "В текущем проекте есть несохранённые изменения:", "Enregistrer d'abord": "Сначала сохранить",
      "Continuer sans enregistrer": "Продолжить без сохранения", "Aucun projet sur la carte.": "На карте нет проектов.", "Le MPC ne répond pas.": "MPC не отвечает.",
      "Fait. Regarde l'écran du MPC.": "Готово. Посмотрите на экран MPC.", "Échec": "Ошибка"},
    uk: {"Démarrer": "Почати", "Jouer de la batterie": "Грати на барабанах",
      "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: ноти біжать, ви б’єте по педах", "Un kit depuis un morceau": "Кіт із треку",
      "Morceau → Kit : stems, kit de 16 pads et partition": "Трек → Кіт: стеми, кіт із 16 педів і партитура", "Apprendre": "Навчатися",
      "Premiers pas : la machine en 9 étapes": "Швидкий старт і пам’ятка на одну сторінку", "Fiche d'une page": "Пам’ятка на одну сторінку",
      "Projet sur la MPC": "Проєкт на MPC", "Nouveau projet": "Новий проєкт", "Enregistrer": "Зберегти", "Ouvrir…": "Відкрити…", "Ouvrir": "Відкрити",
      "Annuler": "Скасувати", "sans nom": "без назви", "changements non enregistrés": "є незбережені зміни", "enregistré": "збережено",
      "pas encore enregistré": "ще не збережено", "Le projet en cours a des changements non enregistrés :": "У поточному проєкті є незбережені зміни:",
      "Enregistrer d'abord": "Спершу зберегти", "Continuer sans enregistrer": "Продовжити без збереження", "Aucun projet sur la carte.": "На карті немає проєктів.",
      "Le MPC ne répond pas.": "MPC не відповідає.", "Fait. Regarde l'écran du MPC.": "Готово. Подивіться на екран MPC.", "Échec": "Помилка"},
    pt: {"Démarrer": "Começar", "Jouer de la batterie": "Tocar bateria",
      "Beat-Train : les notes défilent, tu tapes les pads": "Beat-Train: as notas passam, tu bates nos pads", "Un kit depuis un morceau": "Um kit a partir de uma música",
      "Morceau → Kit : stems, kit de 16 pads et partition": "Música → Kit: stems, kit de 16 pads e partitura", "Apprendre": "Aprender",
      "Premiers pas : la machine en 9 étapes": "Início rápido e a folha de uma página", "Fiche d'une page": "Folha de uma página", "Projet sur la MPC": "Projeto na MPC",
      "Nouveau projet": "Novo projeto", "Enregistrer": "Guardar", "Ouvrir…": "Abrir…", "Ouvrir": "Abrir", "Annuler": "Cancelar", "sans nom": "sem nome",
      "changements non enregistrés": "alterações não guardadas", "enregistré": "guardado", "pas encore enregistré": "ainda não guardado",
      "Le projet en cours a des changements non enregistrés :": "O projeto atual tem alterações não guardadas:", "Enregistrer d'abord": "Guardar primeiro",
      "Continuer sans enregistrer": "Continuar sem guardar", "Aucun projet sur la carte.": "Nenhum projeto no cartão.", "Le MPC ne répond pas.": "A MPC não responde.",
      "Fait. Regarde l'écran du MPC.": "Feito. Olha para o ecrã da MPC.", "Échec": "Falhou"},
  };
  const T = s => (WORDS[lang] && s in WORDS[lang]) ? WORDS[lang][s] : s;
  const at = lang === "fr" ? "" : "/" + lang; // the games' pages in this language
  const book = ["nl", "ru", "uk", "pt"].includes(lang) ? "/en" : at; // no manual in these yet (docs/<language>): the English one
  const learn = lang === "fr" ? "/docs/premiers-pas" : book + "/docs/quickstart";
  const card = (href, tone, title, line) =>
    '<a class="learn-card start-card" href="' + href + '" style="--tone:var(' + tone + ')"><span class="learn-title"></span><span class="aside"></span></a>';
  box.innerHTML = '<h2 class="label start-head"></h2><div class="learn start-cards">' +
    card(at + "/beattrain", "--coral") + card(at + "/songkit", "--mint") + card(learn, "--logo") + "</div>" +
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
  $("start-sheet").href = book + "/docs/fiche";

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
