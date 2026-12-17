// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: Beat-Train on the page (beattrain.html). A drum chart in the open song.ini + notes.mid format (as Clone
// Hero's) from BeatTrain/Songs on the card, its audio played by this computer, and the MPC's pads as the drums: GET
// /pads hands over each hit with the MPC's own time (web_app.cpp), so a hit is judged where it was struck, not when
// its reply came. The pads as the Beat-Train app has them: 1-4 snare (red), hi-hat (yellow), tom (blue), cymbal (the
// fourth lane), 5 the kick, 8 the floor tom (the fourth lane too); a song's sounds/ folder (kick, red, yellow, blue,
// orange, green .wav, as Beat-Train and Trackyard write it) is played on each hit. A keyboard plays too: Space the
// kick, D F J K the colours.
"use strict";

const BT_WORDS = {
  en: {"Joue la batterie sur tes pads": "Play the drums on your pads", "Pads : en attente": "Pads: waiting", "Pads : connectés": "Pads: connected",
    "Pads : tape un pad pour tester": "Pads: hit a pad to test", "Pads : MPC introuvable": "Pads: MPC not found", "Morceaux": "Songs", "Actualiser": "Refresh",
    "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "The songs come from the BeatTrain/Songs folder on the card.",
    "Réglages": "Settings", "Difficulté": "Difficulty", "Expert": "Expert", "Difficile": "Hard", "Moyen": "Medium", "Facile": "Easy",
    "Vitesse de défilement": "Scroll speed", "Décalage audio": "Audio offset", "Couper la batterie du morceau (tu la joues)": "Mute the song's drums (you play them)",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "The pads: each column is a colour, the bottom row is the kick.",
    "Score": "Score", "Série": "Streak", "Multiplicateur": "Multiplier", "Précision": "Accuracy", "Arrêter": "Stop", "Rejouer": "Play again",
    "Autre morceau": "Another song", "Jouer": "Play", "Chargement…": "Loading…", "Aucun morceau dans BeatTrain/Songs.": "No song in BeatTrain/Songs.",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "No SD card in the MPC, or the card is lent to the computer.",
    "Pas de partition de batterie à ce niveau.": "No drum part at this level.", "Pas de notes.mid dans ce dossier.": "No notes.mid in this folder.",
    "Pas de son lisible dans ce dossier.": "No playable audio in this folder.", "Meilleur score": "Best score", "Perfect": "Perfect", "Bien": "Great",
    "Juste": "Good", "Raté": "Miss", "Série max": "Best streak", "Fin du morceau": "End of the song", "Arrêté": "Stopped", "Grosse caisse": "Kick", "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "The pads, as in Beat-Train: 1 snare, 2 hi-hat, 3 tom, 4 cymbal, 5 kick, 8 floor tom.", "Sons des pads (dossier sounds du morceau)": "Pad sounds (the song's sounds folder)", "Supprimer": "Delete", "Supprimer ce morceau de la carte ?": "Delete this song from the card?", "Impossible de supprimer :": "Could not delete:"},
  de: {"Joue la batterie sur tes pads": "Spiel Schlagzeug auf deinen Pads", "Pads : en attente": "Pads: warten", "Pads : connectés": "Pads: verbunden",
    "Pads : tape un pad pour tester": "Pads: schlag ein Pad zum Testen", "Pads : MPC introuvable": "Pads: MPC nicht gefunden", "Morceaux": "Songs", "Actualiser": "Aktualisieren",
    "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "Die Songs kommen aus dem Ordner BeatTrain/Songs der Karte.",
    "Réglages": "Einstellungen", "Difficulté": "Schwierigkeit", "Expert": "Experte", "Difficile": "Schwer", "Moyen": "Mittel", "Facile": "Leicht",
    "Vitesse de défilement": "Scrolltempo", "Décalage audio": "Audioversatz", "Couper la batterie du morceau (tu la joues)": "Schlagzeug des Songs stumm (du spielst es)",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "Die Pads: jede Spalte eine Farbe, die untere Reihe die Bassdrum.",
    "Score": "Punkte", "Série": "Serie", "Multiplicateur": "Multiplikator", "Précision": "Genauigkeit", "Arrêter": "Stopp", "Rejouer": "Nochmal",
    "Autre morceau": "Anderer Song", "Jouer": "Spielen", "Chargement…": "Laden…", "Aucun morceau dans BeatTrain/Songs.": "Kein Song in BeatTrain/Songs.",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "Keine SD-Karte im MPC, oder sie ist an den Computer verliehen.",
    "Pas de partition de batterie à ce niveau.": "Keine Schlagzeugspur in dieser Stufe.", "Pas de notes.mid dans ce dossier.": "Keine notes.mid in diesem Ordner.",
    "Pas de son lisible dans ce dossier.": "Kein abspielbares Audio in diesem Ordner.", "Meilleur score": "Bestwert", "Perfect": "Perfekt", "Bien": "Gut",
    "Juste": "Knapp", "Raté": "Daneben", "Série max": "Beste Serie", "Fin du morceau": "Songende", "Arrêté": "Gestoppt", "Grosse caisse": "Bassdrum", "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "Die Pads wie in Beat-Train: 1 Snare, 2 Hi-Hat, 3 Tom, 4 Becken, 5 Bassdrum, 8 Standtom.", "Sons des pads (dossier sounds du morceau)": "Pad-Klänge (Ordner sounds des Songs)", "Supprimer": "Löschen", "Supprimer ce morceau de la carte ?": "Diesen Song von der Karte löschen?", "Impossible de supprimer :": "Löschen fehlgeschlagen:"},
  it: {"Joue la batterie sur tes pads": "Suona la batteria sui pad", "Pads : en attente": "Pad: in attesa", "Pads : connectés": "Pad: collegati",
    "Pads : tape un pad pour tester": "Pad: colpisci un pad per provare", "Pads : MPC introuvable": "Pad: MPC non trovato", "Morceaux": "Brani", "Actualiser": "Aggiorna",
    "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "I brani vengono dalla cartella BeatTrain/Songs della scheda.",
    "Réglages": "Impostazioni", "Difficulté": "Difficoltà", "Expert": "Esperto", "Difficile": "Difficile", "Moyen": "Medio", "Facile": "Facile",
    "Vitesse de défilement": "Velocità di scorrimento", "Décalage audio": "Ritardo audio", "Couper la batterie du morceau (tu la joues)": "Togli la batteria del brano (la suoni tu)",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "I pad: ogni colonna è un colore, la fila in basso è la cassa.",
    "Score": "Punti", "Série": "Serie", "Multiplicateur": "Moltiplicatore", "Précision": "Precisione", "Arrêter": "Ferma", "Rejouer": "Rigioca",
    "Autre morceau": "Altro brano", "Jouer": "Gioca", "Chargement…": "Caricamento…", "Aucun morceau dans BeatTrain/Songs.": "Nessun brano in BeatTrain/Songs.",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "Nessuna scheda SD nell'MPC, oppure è prestata al computer.",
    "Pas de partition de batterie à ce niveau.": "Nessuna parte di batteria a questo livello.", "Pas de notes.mid dans ce dossier.": "Nessun notes.mid in questa cartella.",
    "Pas de son lisible dans ce dossier.": "Nessun audio riproducibile in questa cartella.", "Meilleur score": "Record", "Perfect": "Perfetto", "Bien": "Ottimo",
    "Juste": "Buono", "Raté": "Mancato", "Série max": "Serie migliore", "Fin du morceau": "Fine del brano", "Arrêté": "Fermato", "Grosse caisse": "Cassa", "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "I pad, come in Beat-Train: 1 rullante, 2 charleston, 3 tom, 4 piatto, 5 cassa, 8 timpano.", "Sons des pads (dossier sounds du morceau)": "Suoni dei pad (cartella sounds del brano)", "Supprimer": "Elimina", "Supprimer ce morceau de la carte ?": "Eliminare questo brano dalla scheda?", "Impossible de supprimer :": "Impossibile eliminare:"},
  es: {"Joue la batterie sur tes pads": "Toca la batería en tus pads", "Pads : en attente": "Pads: esperando", "Pads : connectés": "Pads: conectados",
    "Pads : tape un pad pour tester": "Pads: toca un pad para probar", "Pads : MPC introuvable": "Pads: MPC no encontrado", "Morceaux": "Canciones", "Actualiser": "Actualizar",
    "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "Las canciones vienen de la carpeta BeatTrain/Songs de la tarjeta.",
    "Réglages": "Ajustes", "Difficulté": "Dificultad", "Expert": "Experto", "Difficile": "Difícil", "Moyen": "Medio", "Facile": "Fácil",
    "Vitesse de défilement": "Velocidad", "Décalage audio": "Desfase de audio", "Couper la batterie du morceau (tu la joues)": "Silenciar la batería de la canción (la tocas tú)",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "Los pads: cada columna es un color, la fila de abajo es el bombo.",
    "Score": "Puntos", "Série": "Racha", "Multiplicateur": "Multiplicador", "Précision": "Precisión", "Arrêter": "Parar", "Rejouer": "Otra vez",
    "Autre morceau": "Otra canción", "Jouer": "Jugar", "Chargement…": "Cargando…", "Aucun morceau dans BeatTrain/Songs.": "No hay canciones en BeatTrain/Songs.",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "No hay tarjeta SD en el MPC, o está prestada al ordenador.",
    "Pas de partition de batterie à ce niveau.": "No hay parte de batería en este nivel.", "Pas de notes.mid dans ce dossier.": "No hay notes.mid en esta carpeta.",
    "Pas de son lisible dans ce dossier.": "No hay audio reproducible en esta carpeta.", "Meilleur score": "Mejor puntuación", "Perfect": "Perfecto", "Bien": "Genial",
    "Juste": "Bien", "Raté": "Fallo", "Série max": "Mejor racha", "Fin du morceau": "Fin de la canción", "Arrêté": "Parado", "Grosse caisse": "Bombo", "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "Los pads, como en Beat-Train: 1 caja, 2 charles, 3 tom, 4 platillo, 5 bombo, 8 tom de suelo.", "Sons des pads (dossier sounds du morceau)": "Sonidos de los pads (carpeta sounds de la canción)", "Supprimer": "Eliminar", "Supprimer ce morceau de la carte ?": "¿Eliminar esta canción de la tarjeta?", "Impossible de supprimer :": "No se pudo eliminar:"},
  pl: {"Joue la batterie sur tes pads": "Graj na perkusji na swoich padach", "Pads : en attente": "Pady: oczekiwanie", "Pads : connectés": "Pady: połączone",
    "Pads : tape un pad pour tester": "Pady: uderz w pad, aby sprawdzić", "Pads : MPC introuvable": "Pady: nie znaleziono MPC", "Morceaux": "Utwory",
    "Actualiser": "Odśwież", "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "Utwory pochodzą z folderu BeatTrain/Songs na karcie.",
    "Réglages": "Ustawienia", "Difficulté": "Poziom trudności", "Expert": "Ekspert", "Difficile": "Trudny", "Moyen": "Średni", "Facile": "Łatwy",
    "Vitesse de défilement": "Szybkość przewijania", "Décalage audio": "Przesunięcie audio",
    "Couper la batterie du morceau (tu la joues)": "Wycisz perkusję w utworze (grasz ją Ty)",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "Pady: każda kolumna to kolor, dolny rząd to stopa.", "Score": "Wynik",
    "Série": "Seria", "Multiplicateur": "Mnożnik", "Précision": "Celność", "Arrêter": "Zatrzymaj", "Rejouer": "Zagraj ponownie", "Autre morceau": "Inny utwór",
    "Jouer": "Graj", "Chargement…": "Wczytywanie…", "Aucun morceau dans BeatTrain/Songs.": "Brak utworów w BeatTrain/Songs.",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "Brak karty SD w MPC albo karta jest udostępniona komputerowi.",
    "Pas de partition de batterie à ce niveau.": "Brak partii perkusji na tym poziomie.", "Pas de notes.mid dans ce dossier.": "Brak notes.mid w tym folderze.",
    "Pas de son lisible dans ce dossier.": "Brak dźwięku do odtworzenia w tym folderze.", "Meilleur score": "Najlepszy wynik", "Perfect": "Perfekcyjnie", "Bien": "Świetnie",
    "Juste": "Dobrze", "Raté": "Pudło", "Série max": "Najdłuższa seria", "Fin du morceau": "Koniec utworu", "Arrêté": "Zatrzymano", "Grosse caisse": "Stopa",
    "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "Pady jak w Beat-Train: 1 werbel, 2 hi-hat, 3 tom, 4 talerz, 5 stopa, 8 floor tom.",
    "Sons des pads (dossier sounds du morceau)": "Brzmienia padów (folder sounds utworu)", "Supprimer": "Usuń",
    "Supprimer ce morceau de la carte ?": "Usunąć ten utwór z karty?", "Impossible de supprimer :": "Nie udało się usunąć:"},
  zh: {"Joue la batterie sur tes pads": "用你的 Pad 打鼓", "Pads : en attente": "Pad：等待中", "Pads : connectés": "Pad：已连接", "Pads : tape un pad pour tester": "Pad：敲一下 Pad 测试",
    "Pads : MPC introuvable": "Pad：未找到 MPC", "Morceaux": "歌曲", "Actualiser": "刷新",
    "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "歌曲来自卡上的 BeatTrain/Songs 文件夹。", "Réglages": "设置", "Difficulté": "难度", "Expert": "专家", "Difficile": "困难",
    "Moyen": "中等", "Facile": "简单", "Vitesse de défilement": "滚动速度", "Décalage audio": "音频偏移", "Couper la batterie du morceau (tu la joues)": "静音歌曲中的鼓（由你来演奏）",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "Pad：每列一种颜色，最下面一排是底鼓。", "Score": "得分", "Série": "连击", "Multiplicateur": "倍数",
    "Précision": "准确率", "Arrêter": "停止", "Rejouer": "再玩一次", "Autre morceau": "换一首歌", "Jouer": "开始", "Chargement…": "正在加载…",
    "Aucun morceau dans BeatTrain/Songs.": "BeatTrain/Songs 中没有歌曲。", "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "MPC 中没有 SD 卡，或卡正由电脑使用。",
    "Pas de partition de batterie à ce niveau.": "该难度没有鼓谱。", "Pas de notes.mid dans ce dossier.": "此文件夹中没有 notes.mid。",
    "Pas de son lisible dans ce dossier.": "此文件夹中没有可播放的音频。", "Meilleur score": "最高分", "Perfect": "完美", "Bien": "很棒", "Juste": "不错", "Raté": "失误", "Série max": "最高连击",
    "Fin du morceau": "歌曲结束", "Arrêté": "已停止", "Grosse caisse": "底鼓",
    "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "Pad 排列同 Beat-Train：1 军鼓，2 踩镲，3 嗵鼓，4 吊镲，5 底鼓，8 落地嗵鼓。",
    "Sons des pads (dossier sounds du morceau)": "Pad 音色（歌曲的 sounds 文件夹）", "Supprimer": "删除", "Supprimer ce morceau de la carte ?": "从卡上删除这首歌曲？",
    "Impossible de supprimer :": "无法删除："},
  ja: {"Joue la batterie sur tes pads": "パッドでドラムを演奏しよう", "Pads : en attente": "パッド: 待機中", "Pads : connectés": "パッド: 接続済み", "Pads : tape un pad pour tester": "パッド: 叩いてテスト",
    "Pads : MPC introuvable": "パッド: MPCが見つかりません", "Morceaux": "曲", "Actualiser": "更新",
    "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "曲はカードのBeatTrain/Songsフォルダから読み込まれます。", "Réglages": "設定", "Difficulté": "難易度", "Expert": "エキスパート",
    "Difficile": "むずかしい", "Moyen": "ふつう", "Facile": "かんたん", "Vitesse de défilement": "スクロール速度", "Décalage audio": "オーディオオフセット",
    "Couper la batterie du morceau (tu la joues)": "曲のドラムをミュート（自分で演奏）",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "パッド: 列ごとに色が違い、一番下の列はキックです。", "Score": "スコア", "Série": "コンボ",
    "Multiplicateur": "倍率", "Précision": "精度", "Arrêter": "停止", "Rejouer": "もう一度", "Autre morceau": "別の曲", "Jouer": "プレイ", "Chargement…": "読み込み中…",
    "Aucun morceau dans BeatTrain/Songs.": "BeatTrain/Songsに曲がありません。",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "MPCにSDカードがないか、カードをパソコンが使用中です。",
    "Pas de partition de batterie à ce niveau.": "この難易度のドラム譜面はありません。", "Pas de notes.mid dans ce dossier.": "このフォルダにnotes.midがありません。",
    "Pas de son lisible dans ce dossier.": "このフォルダに再生できるオーディオがありません。", "Meilleur score": "ベストスコア", "Perfect": "パーフェクト", "Bien": "グレート", "Juste": "グッド", "Raté": "ミス",
    "Série max": "最大コンボ", "Fin du morceau": "曲が終了しました", "Arrêté": "停止しました", "Grosse caisse": "キック",
    "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "パッドはBeat-Trainと同じ: 1 スネア、2 ハイハット、3 タム、4 シンバル、5 キック、8 フロアタム。",
    "Sons des pads (dossier sounds du morceau)": "パッドの音（曲のsoundsフォルダ）", "Supprimer": "削除", "Supprimer ce morceau de la carte ?": "この曲をカードから削除しますか？",
    "Impossible de supprimer :": "削除できませんでした:"},
  ko: {"Joue la batterie sur tes pads": "패드로 드럼을 연주하세요", "Pads : en attente": "패드: 대기 중", "Pads : connectés": "패드: 연결됨",
    "Pads : tape un pad pour tester": "패드: 패드를 쳐서 테스트하세요", "Pads : MPC introuvable": "패드: MPC를 찾을 수 없음", "Morceaux": "곡", "Actualiser": "새로 고침",
    "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "곡은 카드의 BeatTrain/Songs 폴더에서 불러옵니다.", "Réglages": "설정", "Difficulté": "난이도", "Expert": "전문가",
    "Difficile": "어려움", "Moyen": "보통", "Facile": "쉬움", "Vitesse de défilement": "스크롤 속도", "Décalage audio": "오디오 오프셋",
    "Couper la batterie du morceau (tu la joues)": "곡의 드럼 음소거 (직접 연주)",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "패드: 열마다 색이 다르고, 맨 아랫줄은 킥입니다.", "Score": "점수", "Série": "콤보",
    "Multiplicateur": "배수", "Précision": "정확도", "Arrêter": "정지", "Rejouer": "다시 하기", "Autre morceau": "다른 곡", "Jouer": "플레이", "Chargement…": "불러오는 중…",
    "Aucun morceau dans BeatTrain/Songs.": "BeatTrain/Songs에 곡이 없습니다.",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "MPC에 SD 카드가 없거나 컴퓨터에서 카드를 사용 중입니다.",
    "Pas de partition de batterie à ce niveau.": "이 난이도의 드럼 파트가 없습니다.", "Pas de notes.mid dans ce dossier.": "이 폴더에 notes.mid가 없습니다.",
    "Pas de son lisible dans ce dossier.": "이 폴더에 재생할 수 있는 오디오가 없습니다.", "Meilleur score": "최고 점수", "Perfect": "퍼펙트", "Bien": "그레이트", "Juste": "굿", "Raté": "미스",
    "Série max": "최대 콤보", "Fin du morceau": "곡 종료", "Arrêté": "정지됨", "Grosse caisse": "킥",
    "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "패드는 Beat-Train과 동일: 1 스네어, 2 하이햇, 3 탐, 4 심벌, 5 킥, 8 플로어 탐.",
    "Sons des pads (dossier sounds du morceau)": "패드 사운드 (곡의 sounds 폴더)", "Supprimer": "삭제", "Supprimer ce morceau de la carte ?": "이 곡을 카드에서 삭제할까요?",
    "Impossible de supprimer :": "삭제하지 못했습니다:"},
  nl: {"Joue la batterie sur tes pads": "Drum op je pads", "Pads : en attente": "Pads: wachten", "Pads : connectés": "Pads: verbonden",
    "Pads : tape un pad pour tester": "Pads: sla op een pad om te testen", "Pads : MPC introuvable": "Pads: MPC niet gevonden", "Morceaux": "Nummers",
    "Actualiser": "Vernieuwen", "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "De nummers komen uit de map BeatTrain/Songs op de kaart.",
    "Réglages": "Instellingen", "Difficulté": "Moeilijkheid", "Expert": "Expert", "Difficile": "Moeilijk", "Moyen": "Gemiddeld", "Facile": "Makkelijk",
    "Vitesse de défilement": "Scrollsnelheid", "Décalage audio": "Audiovertraging",
    "Couper la batterie du morceau (tu la joues)": "De drums van het nummer dempen (jij speelt ze)",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "De pads: elke kolom heeft een kleur, de onderste rij is de kick.",
    "Score": "Score", "Série": "Reeks", "Multiplicateur": "Vermenigvuldiger", "Précision": "Nauwkeurigheid", "Arrêter": "Stoppen", "Rejouer": "Opnieuw spelen",
    "Autre morceau": "Ander nummer", "Jouer": "Spelen", "Chargement…": "Laden…", "Aucun morceau dans BeatTrain/Songs.": "Geen nummer in BeatTrain/Songs.",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "Geen SD-kaart in de MPC, of de kaart is uitgeleend aan de computer.",
    "Pas de partition de batterie à ce niveau.": "Geen drumpartij op dit niveau.", "Pas de notes.mid dans ce dossier.": "Geen notes.mid in deze map.",
    "Pas de son lisible dans ce dossier.": "Geen afspeelbaar geluid in deze map.", "Meilleur score": "Beste score", "Perfect": "Perfect", "Bien": "Goed", "Juste": "Oké",
    "Raté": "Gemist", "Série max": "Langste reeks", "Fin du morceau": "Einde van het nummer", "Arrêté": "Gestopt", "Grosse caisse": "Kick",
    "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "De pads, zoals in Beat-Train: 1 snare, 2 hi-hat, 3 tom, 4 bekken, 5 kick, 8 floortom.",
    "Sons des pads (dossier sounds du morceau)": "Padgeluiden (map sounds van het nummer)", "Supprimer": "Verwijderen",
    "Supprimer ce morceau de la carte ?": "Dit nummer van de kaart verwijderen?", "Impossible de supprimer :": "Verwijderen mislukt:"},
  ru: {"Joue la batterie sur tes pads": "Играйте на барабанах на пэдах", "Pads : en attente": "Пэды: ожидание", "Pads : connectés": "Пэды: подключены",
    "Pads : tape un pad pour tester": "Пэды: ударьте по пэду для проверки", "Pads : MPC introuvable": "Пэды: MPC не найден", "Morceaux": "Треки", "Actualiser": "Обновить",
    "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "Треки берутся из папки BeatTrain/Songs на карте.", "Réglages": "Настройки",
    "Difficulté": "Сложность", "Expert": "Эксперт", "Difficile": "Сложно", "Moyen": "Средне", "Facile": "Легко", "Vitesse de défilement": "Скорость прокрутки",
    "Décalage audio": "Сдвиг звука", "Couper la batterie du morceau (tu la joues)": "Заглушить барабаны трека (их играете вы)",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "Пэды: у каждого столбца свой цвет, нижний ряд — бочка.", "Score": "Счёт",
    "Série": "Серия", "Multiplicateur": "Множитель", "Précision": "Точность", "Arrêter": "Остановить", "Rejouer": "Сыграть ещё раз", "Autre morceau": "Другой трек",
    "Jouer": "Играть", "Chargement…": "Загрузка…", "Aucun morceau dans BeatTrain/Songs.": "В BeatTrain/Songs нет треков.",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "В MPC нет SD-карты, или карта передана компьютеру.",
    "Pas de partition de batterie à ce niveau.": "На этом уровне нет партии барабанов.", "Pas de notes.mid dans ce dossier.": "В этой папке нет notes.mid.",
    "Pas de son lisible dans ce dossier.": "В этой папке нет звука, который можно воспроизвести.", "Meilleur score": "Лучший счёт", "Perfect": "Идеально",
    "Bien": "Отлично", "Juste": "Хорошо", "Raté": "Мимо", "Série max": "Лучшая серия", "Fin du morceau": "Конец трека", "Arrêté": "Остановлено", "Grosse caisse": "Бочка",
    "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "Пэды, как в Beat-Train: 1 малый барабан, 2 хай-хэт, 3 том, 4 тарелка, 5 бочка, 8 напольный том.",
    "Sons des pads (dossier sounds du morceau)": "Звуки пэдов (папка sounds трека)", "Supprimer": "Удалить",
    "Supprimer ce morceau de la carte ?": "Удалить этот трек с карты?", "Impossible de supprimer :": "Не удалось удалить:"},
  uk: {"Joue la batterie sur tes pads": "Грайте на барабанах на педах", "Pads : en attente": "Педи: очікування", "Pads : connectés": "Педи: під’єднано",
    "Pads : tape un pad pour tester": "Педи: вдарте по педу для перевірки", "Pads : MPC introuvable": "Педи: MPC не знайдено", "Morceaux": "Треки",
    "Actualiser": "Оновити", "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "Треки беруться з папки BeatTrain/Songs на карті.",
    "Réglages": "Налаштування", "Difficulté": "Складність", "Expert": "Експерт", "Difficile": "Складно", "Moyen": "Середньо", "Facile": "Легко",
    "Vitesse de défilement": "Швидкість прокручування", "Décalage audio": "Зсув звуку",
    "Couper la batterie du morceau (tu la joues)": "Вимкнути барабани треку (їх граєте ви)",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "Педи: кожен стовпець має свій колір, нижній ряд — бас-барабан.",
    "Score": "Рахунок", "Série": "Серія", "Multiplicateur": "Множник", "Précision": "Точність", "Arrêter": "Зупинити", "Rejouer": "Зіграти ще раз",
    "Autre morceau": "Інший трек", "Jouer": "Грати", "Chargement…": "Завантаження…", "Aucun morceau dans BeatTrain/Songs.": "У BeatTrain/Songs немає треків.",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "У MPC немає SD-карти, або карту передано комп’ютеру.",
    "Pas de partition de batterie à ce niveau.": "На цьому рівні немає партії барабанів.", "Pas de notes.mid dans ce dossier.": "У цій папці немає notes.mid.",
    "Pas de son lisible dans ce dossier.": "У цій папці немає звуку, який можна відтворити.", "Meilleur score": "Найкращий рахунок", "Perfect": "Ідеально",
    "Bien": "Чудово", "Juste": "Добре", "Raté": "Повз", "Série max": "Найкраща серія", "Fin du morceau": "Кінець треку", "Arrêté": "Зупинено",
    "Grosse caisse": "Бас-барабан",
    "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "Педи, як у Beat-Train: 1 малий барабан, 2 хай-хет, 3 том, 4 тарілка, 5 бас-барабан, 8 підлоговий том.",
    "Sons des pads (dossier sounds du morceau)": "Звуки педів (папка sounds треку)", "Supprimer": "Видалити",
    "Supprimer ce morceau de la carte ?": "Видалити цей трек із карти?", "Impossible de supprimer :": "Не вдалося видалити:"},
  pt: {"Joue la batterie sur tes pads": "Toca bateria nos teus pads", "Pads : en attente": "Pads: à espera", "Pads : connectés": "Pads: ligados",
    "Pads : tape un pad pour tester": "Pads: bate num pad para testar", "Pads : MPC introuvable": "Pads: MPC não encontrada", "Morceaux": "Músicas",
    "Actualiser": "Atualizar", "Les morceaux viennent du dossier BeatTrain/Songs de la carte.": "As músicas vêm da pasta BeatTrain/Songs do cartão.",
    "Réglages": "Definições", "Difficulté": "Dificuldade", "Expert": "Perito", "Difficile": "Difícil", "Moyen": "Médio", "Facile": "Fácil",
    "Vitesse de défilement": "Velocidade de deslocamento", "Décalage audio": "Desvio do áudio",
    "Couper la batterie du morceau (tu la joues)": "Silenciar a bateria da música (tocas tu)",
    "Les pads : chaque colonne est une couleur, la rangée du bas est la grosse caisse.": "Os pads: cada coluna é uma cor, a fila de baixo é o bombo.",
    "Score": "Pontuação", "Série": "Sequência", "Multiplicateur": "Multiplicador", "Précision": "Precisão", "Arrêter": "Parar", "Rejouer": "Tocar de novo",
    "Autre morceau": "Outra música", "Jouer": "Tocar", "Chargement…": "A carregar…", "Aucun morceau dans BeatTrain/Songs.": "Nenhuma música em BeatTrain/Songs.",
    "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur.": "Não há cartão SD na MPC, ou o cartão está emprestado ao computador.",
    "Pas de partition de batterie à ce niveau.": "Não há parte de bateria neste nível.", "Pas de notes.mid dans ce dossier.": "Não há notes.mid nesta pasta.",
    "Pas de son lisible dans ce dossier.": "Não há som legível nesta pasta.", "Meilleur score": "Melhor pontuação", "Perfect": "Perfeito", "Bien": "Muito bom",
    "Juste": "Bom", "Raté": "Falhado", "Série max": "Melhor sequência", "Fin du morceau": "Fim da música", "Arrêté": "Parado", "Grosse caisse": "Bombo",
    "Les pads, comme dans Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "Os pads, como no Beat-Train: 1 tarola, 2 prato de choque, 3 timbalão, 4 prato, 5 bombo, 8 timbalão de chão.",
    "Sons des pads (dossier sounds du morceau)": "Sons dos pads (pasta sounds da música)", "Supprimer": "Eliminar",
    "Supprimer ce morceau de la carte ?": "Eliminar esta música do cartão?", "Impossible de supprimer :": "Não foi possível eliminar:"},
};

// Perfect'OS: for beginners, kick and snare alone, and the next level offered at 80 %.
const BT_STEP_WORDS = {
  en: {"Débutant : grosse caisse et caisse claire seulement": "Beginner: kick and snare only", "Bravo ! Ajoute maintenant les autres pads.": "Well done! Now add the other pads.",
    "Bravo ! Essaie le niveau au-dessus.": "Well done! Try the next level up.", "Tous les pads": "All the pads", "Niveau suivant": "Next level"},
  de: {"Débutant : grosse caisse et caisse claire seulement": "Anfänger: nur Bassdrum und Snare", "Bravo ! Ajoute maintenant les autres pads.": "Super! Nimm jetzt die anderen Pads dazu.",
    "Bravo ! Essaie le niveau au-dessus.": "Super! Probier die nächste Stufe.", "Tous les pads": "Alle Pads", "Niveau suivant": "Nächste Stufe"},
  it: {"Débutant : grosse caisse et caisse claire seulement": "Principiante: solo cassa e rullante", "Bravo ! Ajoute maintenant les autres pads.": "Bravo! Ora aggiungi gli altri pad.",
    "Bravo ! Essaie le niveau au-dessus.": "Bravo! Prova il livello successivo.", "Tous les pads": "Tutti i pad", "Niveau suivant": "Livello successivo"},
  es: {"Débutant : grosse caisse et caisse claire seulement": "Principiante: solo bombo y caja", "Bravo ! Ajoute maintenant les autres pads.": "¡Bien! Ahora añade los otros pads.",
    "Bravo ! Essaie le niveau au-dessus.": "¡Bien! Prueba el nivel siguiente.", "Tous les pads": "Todos los pads", "Niveau suivant": "Nivel siguiente"},
  pl: {"Débutant : grosse caisse et caisse claire seulement": "Początkujący: tylko stopa i werbel",
    "Bravo ! Ajoute maintenant les autres pads.": "Brawo! Teraz dodaj pozostałe pady.", "Bravo ! Essaie le niveau au-dessus.": "Brawo! Spróbuj wyższego poziomu.",
    "Tous les pads": "Wszystkie pady", "Niveau suivant": "Następny poziom"},
  zh: {"Débutant : grosse caisse et caisse claire seulement": "初学者：只有底鼓和军鼓", "Bravo ! Ajoute maintenant les autres pads.": "太棒了！现在加入其他 Pad。",
    "Bravo ! Essaie le niveau au-dessus.": "太棒了！试试更高的难度。", "Tous les pads": "全部 Pad", "Niveau suivant": "下一难度"},
  ja: {"Débutant : grosse caisse et caisse claire seulement": "初心者: キックとスネアのみ", "Bravo ! Ajoute maintenant les autres pads.": "お見事！次は他のパッドも加えましょう。",
    "Bravo ! Essaie le niveau au-dessus.": "お見事！次の難易度に挑戦しましょう。", "Tous les pads": "すべてのパッド", "Niveau suivant": "次の難易度"},
  ko: {"Débutant : grosse caisse et caisse claire seulement": "초보자: 킥과 스네어만", "Bravo ! Ajoute maintenant les autres pads.": "잘했어요! 이제 나머지 패드도 추가해 보세요.",
    "Bravo ! Essaie le niveau au-dessus.": "잘했어요! 다음 난이도에 도전해 보세요.", "Tous les pads": "모든 패드", "Niveau suivant": "다음 난이도"},
  nl: {"Débutant : grosse caisse et caisse claire seulement": "Beginner: alleen kick en snare",
    "Bravo ! Ajoute maintenant les autres pads.": "Goed gedaan! Voeg nu de andere pads toe.",
    "Bravo ! Essaie le niveau au-dessus.": "Goed gedaan! Probeer het volgende niveau.", "Tous les pads": "Alle pads", "Niveau suivant": "Volgend niveau"},
  ru: {"Débutant : grosse caisse et caisse claire seulement": "Новичок: только бочка и малый барабан",
    "Bravo ! Ajoute maintenant les autres pads.": "Отлично! Теперь добавьте остальные пэды.",
    "Bravo ! Essaie le niveau au-dessus.": "Отлично! Попробуйте следующий уровень.", "Tous les pads": "Все пэды", "Niveau suivant": "Следующий уровень"},
  uk: {"Débutant : grosse caisse et caisse claire seulement": "Початківець: лише бас-барабан і малий барабан",
    "Bravo ! Ajoute maintenant les autres pads.": "Чудово! Тепер додайте решту педів.", "Bravo ! Essaie le niveau au-dessus.": "Чудово! Спробуйте наступний рівень.",
    "Tous les pads": "Усі педи", "Niveau suivant": "Наступний рівень"},
  pt: {"Débutant : grosse caisse et caisse claire seulement": "Principiante: só bombo e tarola",
    "Bravo ! Ajoute maintenant les autres pads.": "Muito bem! Agora junta os outros pads.", "Bravo ! Essaie le niveau au-dessus.": "Muito bem! Experimenta o nível acima.",
    "Tous les pads": "Todos os pads", "Niveau suivant": "Nível seguinte"},
};
for (const l in BT_STEP_WORDS) BT_WORDS[l] = Object.assign(BT_WORDS[l] || {}, BT_STEP_WORDS[l]);

// Perfect'OS: two ways to lay the drums on the pads, asked when a song starts: the MPC's habit (kick on 1, the kit's
// bank A) or Beat-Train's own (kick on 5, the kit's bank G).
const BT_LAYOUT_WORDS = {
  en: {"Disposition des pads": "Pad layout", "Kick sur le pad 1 (banque A)": "Kick on pad 1 (bank A)", "Comme Beat-Train : kick sur le pad 5 (banque G)": "As in Beat-Train: kick on pad 5 (bank G)",
    "Sur quels pads joues-tu ?": "Which pads do you play on?", "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "Both layouts are in the song's kit: load the bank that goes with it.",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 kick, 2 snare, 3 hi-hat, 4 cymbal, 5 tom, 8 floor tom.",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 snare, 2 hi-hat, 3 tom, 4 cymbal, 5 kick, 8 floor tom.", "Annuler": "Cancel"},
  de: {"Disposition des pads": "Pad-Belegung", "Kick sur le pad 1 (banque A)": "Bassdrum auf Pad 1 (Bank A)", "Comme Beat-Train : kick sur le pad 5 (banque G)": "Wie in Beat-Train: Bassdrum auf Pad 5 (Bank G)",
    "Sur quels pads joues-tu ?": "Auf welchen Pads spielst du?", "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "Beide Belegungen sind im Kit des Songs: lade die passende Bank.",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 Bassdrum, 2 Snare, 3 Hi-Hat, 4 Becken, 5 Tom, 8 Standtom.",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 Snare, 2 Hi-Hat, 3 Tom, 4 Becken, 5 Bassdrum, 8 Standtom.", "Annuler": "Abbrechen"},
  it: {"Disposition des pads": "Disposizione dei pad", "Kick sur le pad 1 (banque A)": "Cassa sul pad 1 (banco A)", "Comme Beat-Train : kick sur le pad 5 (banque G)": "Come in Beat-Train: cassa sul pad 5 (banco G)",
    "Sur quels pads joues-tu ?": "Su quali pad suoni?", "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "Le due disposizioni sono nel kit del brano: carica il banco giusto.",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 cassa, 2 rullante, 3 charleston, 4 piatto, 5 tom, 8 timpano.",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 rullante, 2 charleston, 3 tom, 4 piatto, 5 cassa, 8 timpano.", "Annuler": "Annulla"},
  es: {"Disposition des pads": "Disposición de los pads", "Kick sur le pad 1 (banque A)": "Bombo en el pad 1 (banco A)", "Comme Beat-Train : kick sur le pad 5 (banque G)": "Como en Beat-Train: bombo en el pad 5 (banco G)",
    "Sur quels pads joues-tu ?": "¿En qué pads tocas?", "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "Las dos disposiciones están en el kit de la canción: carga el banco que corresponde.",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 bombo, 2 caja, 3 charles, 4 platillo, 5 tom, 8 tom de pie.",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 caja, 2 charles, 3 tom, 4 platillo, 5 bombo, 8 tom de pie.", "Annuler": "Cancelar"},
  pl: {"Disposition des pads": "Układ padów", "Kick sur le pad 1 (banque A)": "Stopa na padzie 1 (bank A)",
    "Comme Beat-Train : kick sur le pad 5 (banque G)": "Jak w Beat-Train: stopa na padzie 5 (bank G)", "Sur quels pads joues-tu ?": "Na których padach grasz?",
    "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "Oba układy są w kicie utworu: wczytaj odpowiedni bank.",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 stopa, 2 werbel, 3 hi-hat, 4 talerz, 5 tom, 8 floor tom.",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 werbel, 2 hi-hat, 3 tom, 4 talerz, 5 stopa, 8 floor tom.", "Annuler": "Anuluj"},
  zh: {"Disposition des pads": "Pad 布局", "Kick sur le pad 1 (banque A)": "底鼓在 Pad 1（Bank A）",
    "Comme Beat-Train : kick sur le pad 5 (banque G)": "同 Beat-Train：底鼓在 Pad 5（Bank G）", "Sur quels pads joues-tu ?": "你用哪些 Pad 演奏？",
    "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "歌曲的鼓组包含两种布局：请加载对应的 Bank。",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 底鼓，2 军鼓，3 踩镲，4 吊镲，5 嗵鼓，8 落地嗵鼓。",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 军鼓，2 踩镲，3 嗵鼓，4 吊镲，5 底鼓，8 落地嗵鼓。", "Annuler": "取消"},
  ja: {"Disposition des pads": "パッド配置", "Kick sur le pad 1 (banque A)": "キックをパッド1に（バンクA）",
    "Comme Beat-Train : kick sur le pad 5 (banque G)": "Beat-Trainと同じ: キックをパッド5に（バンクG）", "Sur quels pads joues-tu ?": "どのパッドで演奏しますか？",
    "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "曲のキットには両方の配置が入っています。対応するバンクを読み込んでください。",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 キック、2 スネア、3 ハイハット、4 シンバル、5 タム、8 フロアタム。",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 スネア、2 ハイハット、3 タム、4 シンバル、5 キック、8 フロアタム。", "Annuler": "キャンセル"},
  ko: {"Disposition des pads": "패드 배치", "Kick sur le pad 1 (banque A)": "킥을 패드 1에 (뱅크 A)",
    "Comme Beat-Train : kick sur le pad 5 (banque G)": "Beat-Train과 동일: 킥을 패드 5에 (뱅크 G)", "Sur quels pads joues-tu ?": "어떤 패드로 연주하나요?",
    "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "곡의 킷에 두 배치가 모두 들어 있습니다. 해당하는 뱅크를 불러오세요.",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 킥, 2 스네어, 3 하이햇, 4 심벌, 5 탐, 8 플로어 탐.",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 스네어, 2 하이햇, 3 탐, 4 심벌, 5 킥, 8 플로어 탐.", "Annuler": "취소"},
  nl: {"Disposition des pads": "Padindeling", "Kick sur le pad 1 (banque A)": "Kick op pad 1 (bank A)",
    "Comme Beat-Train : kick sur le pad 5 (banque G)": "Zoals in Beat-Train: kick op pad 5 (bank G)", "Sur quels pads joues-tu ?": "Op welke pads speel je?",
    "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "Beide indelingen zitten in de kit van het nummer: laad de bank die erbij hoort.",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 kick, 2 snare, 3 hi-hat, 4 bekken, 5 tom, 8 floortom.",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 snare, 2 hi-hat, 3 tom, 4 bekken, 5 kick, 8 floortom.", "Annuler": "Annuleren"},
  ru: {"Disposition des pads": "Раскладка пэдов", "Kick sur le pad 1 (banque A)": "Бочка на пэде 1 (банк A)",
    "Comme Beat-Train : kick sur le pad 5 (banque G)": "Как в Beat-Train: бочка на пэде 5 (банк G)", "Sur quels pads joues-tu ?": "На каких пэдах вы играете?",
    "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "Обе раскладки есть в ките трека: загрузите подходящий банк.",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 бочка, 2 малый барабан, 3 хай-хэт, 4 тарелка, 5 том, 8 напольный том.",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 малый барабан, 2 хай-хэт, 3 том, 4 тарелка, 5 бочка, 8 напольный том.",
    "Annuler": "Отмена"},
  uk: {"Disposition des pads": "Розкладка педів", "Kick sur le pad 1 (banque A)": "Бас-барабан на педі 1 (банк A)",
    "Comme Beat-Train : kick sur le pad 5 (banque G)": "Як у Beat-Train: бас-барабан на педі 5 (банк G)", "Sur quels pads joues-tu ?": "На яких педах ви граєте?",
    "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "Обидві розкладки є в кіті треку: завантажте відповідний банк.",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 бас-барабан, 2 малий барабан, 3 хай-хет, 4 тарілка, 5 том, 8 підлоговий том.",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 малий барабан, 2 хай-хет, 3 том, 4 тарілка, 5 бас-барабан, 8 підлоговий том.",
    "Annuler": "Скасувати"},
  pt: {"Disposition des pads": "Disposição dos pads", "Kick sur le pad 1 (banque A)": "Bombo no pad 1 (banco A)",
    "Comme Beat-Train : kick sur le pad 5 (banque G)": "Como no Beat-Train: bombo no pad 5 (banco G)", "Sur quels pads joues-tu ?": "Em que pads tocas?",
    "Les deux dispositions sont dans le kit du morceau : charge la banque qui va avec.": "As duas disposições estão no kit da música: carrega o banco correspondente.",
    "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.": "1 bombo, 2 tarola, 3 prato de choque, 4 prato, 5 timbalão, 8 timbalão de chão.",
    "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.": "1 tarola, 2 prato de choque, 3 timbalão, 4 prato, 5 bombo, 8 timbalão de chão.",
    "Annuler": "Cancelar"},
};
for (const l in BT_LAYOUT_WORDS) BT_WORDS[l] = Object.assign(BT_WORDS[l] || {}, BT_LAYOUT_WORDS[l]);
const BT_PAUSE_WORDS = {
  en: {"Pause": "Pause", "Reprendre": "Resume", "STOP ou PLAY du MPC pour reprendre": "The MPC's STOP or PLAY to resume"},
  de: {"Pause": "Pause", "Reprendre": "Weiter", "STOP ou PLAY du MPC pour reprendre": "STOP oder PLAY am MPC zum Weiterspielen"},
  it: {"Pause": "Pausa", "Reprendre": "Riprendi", "STOP ou PLAY du MPC pour reprendre": "STOP o PLAY dell'MPC per riprendere"},
  es: {"Pause": "Pausa", "Reprendre": "Reanudar", "STOP ou PLAY du MPC pour reprendre": "STOP o PLAY del MPC para reanudar"},
  pl: {"Pause": "Pauza", "Reprendre": "Wznów", "STOP ou PLAY du MPC pour reprendre": "STOP lub PLAY na MPC, aby wznowić"},
  zh: {"Pause": "暂停", "Reprendre": "继续", "STOP ou PLAY du MPC pour reprendre": "按 MPC 上的 STOP 或 PLAY 继续"},
  ja: {"Pause": "一時停止", "Reprendre": "再開", "STOP ou PLAY du MPC pour reprendre": "MPCのSTOPかPLAYで再開"},
  ko: {"Pause": "일시정지", "Reprendre": "계속하기", "STOP ou PLAY du MPC pour reprendre": "MPC의 STOP 또는 PLAY로 계속하기"},
  nl: {"Pause": "Pauze", "Reprendre": "Verder", "STOP ou PLAY du MPC pour reprendre": "STOP of PLAY op de MPC om verder te spelen"},
  ru: {"Pause": "Пауза", "Reprendre": "Продолжить", "STOP ou PLAY du MPC pour reprendre": "STOP или PLAY на MPC, чтобы продолжить"},
  uk: {"Pause": "Пауза", "Reprendre": "Продовжити", "STOP ou PLAY du MPC pour reprendre": "STOP або PLAY на MPC, щоб продовжити"},
  pt: {"Pause": "Pausa", "Reprendre": "Retomar", "STOP ou PLAY du MPC pour reprendre": "STOP ou PLAY na MPC para retomar"},
};
for (const l in BT_PAUSE_WORDS) BT_WORDS[l] = Object.assign(BT_WORDS[l] || {}, BT_PAUSE_WORDS[l]);
const BT_KIT_WORDS = {
  en: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "Load the song's kit on the MPC? The current project was never saved."},
  de: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "Das Kit des Songs auf den MPC laden? Das aktuelle Projekt wurde nie gespeichert."},
  it: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "Caricare il kit del brano sull'MPC? Il progetto attuale non è mai stato salvato."},
  es: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "¿Cargar el kit de la canción en el MPC? El proyecto actual nunca se ha guardado."},
  pl: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "Wczytać kit utworu do MPC? Bieżący projekt nie był jeszcze zapisany."},
  zh: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "将歌曲的鼓组加载到 MPC？当前工程从未保存过。"},
  ja: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "曲のキットをMPCに読み込みますか？現在のプロジェクトは一度も保存されていません。"},
  ko: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "곡의 킷을 MPC에 불러올까요? 현재 프로젝트는 한 번도 저장되지 않았습니다."},
  nl: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "De kit van het nummer op de MPC laden? Het huidige project is nooit opgeslagen."},
  ru: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "Загрузить кит трека на MPC? Текущий проект ни разу не сохранялся."},
  uk: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "Завантажити кіт треку на MPC? Поточний проєкт жодного разу не збережено."},
  pt: {"Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré.": "Carregar o kit da música na MPC? O projeto atual nunca foi guardado."},
};
for (const l in BT_KIT_WORDS) BT_WORDS[l] = Object.assign(BT_WORDS[l] || {}, BT_KIT_WORDS[l]);
const BT_COVER_WORDS = {
  en: {"Vignette": "Cover", "Impossible d'enregistrer la vignette :": "Could not save the cover:", "Pas une image lisible.": "Not a readable picture."},
  de: {"Vignette": "Cover", "Impossible d'enregistrer la vignette :": "Cover konnte nicht gespeichert werden:", "Pas une image lisible.": "Kein lesbares Bild."},
  it: {"Vignette": "Copertina", "Impossible d'enregistrer la vignette :": "Impossibile salvare la copertina:", "Pas une image lisible.": "Non è un'immagine leggibile."},
  es: {"Vignette": "Portada", "Impossible d'enregistrer la vignette :": "No se pudo guardar la portada:", "Pas une image lisible.": "No es una imagen legible."},
  pl: {"Vignette": "Okładka", "Impossible d'enregistrer la vignette :": "Nie udało się zapisać okładki:", "Pas une image lisible.": "Nie można odczytać obrazu."},
  zh: {"Vignette": "封面", "Impossible d'enregistrer la vignette :": "无法保存封面：", "Pas une image lisible.": "无法读取该图片。"},
  ja: {"Vignette": "カバー", "Impossible d'enregistrer la vignette :": "カバーを保存できませんでした:", "Pas une image lisible.": "画像を読み込めません。"},
  ko: {"Vignette": "커버", "Impossible d'enregistrer la vignette :": "커버를 저장하지 못했습니다:", "Pas une image lisible.": "읽을 수 없는 이미지입니다."},
  nl: {"Vignette": "Hoes", "Impossible d'enregistrer la vignette :": "Hoes kon niet worden opgeslagen:", "Pas une image lisible.": "Geen leesbare afbeelding."},
  ru: {"Vignette": "Обложка", "Impossible d'enregistrer la vignette :": "Не удалось сохранить обложку:", "Pas une image lisible.": "Не удаётся прочитать изображение."},
  uk: {"Vignette": "Обкладинка", "Impossible d'enregistrer la vignette :": "Не вдалося зберегти обкладинку:",
    "Pas une image lisible.": "Не вдається прочитати зображення."},
  pt: {"Vignette": "Capa", "Impossible d'enregistrer la vignette :": "Não foi possível guardar a capa:", "Pas une image lisible.": "Não é uma imagem legível."},
};
for (const l in BT_COVER_WORDS) BT_WORDS[l] = Object.assign(BT_WORDS[l] || {}, BT_COVER_WORDS[l]);

window.addEventListener("DOMContentLoaded", () => {
  const lang = document.documentElement.lang || "fr";
  const T = s => (BT_WORDS[lang] && s in BT_WORDS[lang]) ? BT_WORDS[lang][s] : s;
  const el = id => document.getElementById(id);
  document.querySelectorAll("#bt [data-t]").forEach(n => { n.textContent = T(n.textContent.trim()); });

  const SONGS = "BeatTrain/Songs";
  const LANES = [ // 0 the kick, then the colours left to right, as the pads' columns
    {name: "Grosse caisse", colour: "#FF8A3D", key: " "},
    {name: "Rouge", colour: "#FF4848", key: "d"},
    {name: "Jaune", colour: "#FFC145", key: "f"},
    {name: "Bleu", colour: "#4FA3FF", key: "j"},
    {name: "Vert", colour: "#5FD97A", key: "k"},
  ];
  // Each layout: pad (0 is pad 1, bottom left) -> lane and sound; the other pads play nothing. Lanes: 0 kick, 1 snare
  // (red), 2 hi-hat (yellow), 3 tom (blue), 4 cymbal and floor tom (green).
  const LAYOUTS = {
    mpc: {name: "Kick sur le pad 1 (banque A)", legend: "1 grosse caisse, 2 caisse claire, 3 charleston, 4 cymbale, 5 tom, 8 tom basse.",
      lanes: {0: 0, 1: 1, 2: 2, 3: 4, 4: 4, 7: 4}, voices: {0: "kick", 1: "red", 2: "yellow", 3: "orange", 4: "blue", 7: "green"}},
    bt: {name: "Comme Beat-Train : kick sur le pad 5 (banque G)", legend: "1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse.",
      lanes: {0: 1, 1: 2, 2: 3, 3: 4, 4: 0, 7: 4}, voices: {0: "red", 1: "yellow", 2: "blue", 3: "orange", 4: "kick", 7: "green"}},
  };
  let layout = store("layout") === "bt" ? "bt" : "mpc";
  // The screen's columns, left to right, as the pads: each column's lane and the pads it is struck on. Beat-Train's
  // layout draws the kick as a bar across the four.
  const COLUMNS = {
    mpc: {lanes: [0, 1, 2, 4], pads: ["1", "2", "3", "4 · 5 · 8"], colours: ["#FF4848", "#FFC145", "#4FA3FF", "#5FD97A"]}, // the tom goes with the cymbal
    bt: {lanes: [1, 2, 3, 4], pads: ["1", "2", "3", "4 · 8"], bar: "5"},
  };
  // A lane's colour in the layout: with the kick on pad 1, the columns keep their colours (red, yellow, blue, green)
  // and what is struck there changes.
  const colourOf = lane => { const c = COLUMNS[layout]; return c.colours ? c.colours[c.lanes.indexOf(lane)] : LANES[lane].colour; };
  const laneOfPad = pad => (pad in LAYOUTS[layout].lanes ? LAYOUTS[layout].lanes[pad] : -1);
  const VOICES = ["kick", "red", "yellow", "blue", "orange", "green"];
  const WINDOWS = [[0.045, "Perfect", 300], [0.090, "Bien", 200], [0.150, "Juste", 100]]; // seconds either side
  const MISS = 0.150;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem("bt." + k); localStorage.setItem("bt." + k, v); } catch (e) {} return null; }

  // ---- settings
  const diff = el("bt-diff"), speed = el("bt-speed"), offset = el("bt-offset"), mute = el("bt-mute"), padSounds = el("bt-sounds"), simple = el("bt-simple");
  if (store("simple") !== null) simple.checked = store("simple") === "1";
  simple.addEventListener("change", () => store("simple", simple.checked ? "1" : "0"));
  let last = null; // the song played last, for the next level's button
  for (const [input, key] of [[diff, "diff"], [speed, "speed"], [offset, "offset"]]) { const v = store(key); if (v !== null) input.value = v; }
  if (store("mute") !== null) mute.checked = store("mute") === "1";
  if (store("sounds") !== null) padSounds.checked = store("sounds") === "1";
  padSounds.addEventListener("change", () => store("sounds", padSounds.checked ? "1" : "0"));
  const shown = () => { el("bt-speed-v").textContent = (+speed.value).toFixed(1) + "x"; el("bt-offset-v").textContent = (+offset.value > 0 ? "+" : "") + offset.value + " ms"; };
  for (const [input, key] of [[diff, "diff"], [speed, "speed"], [offset, "offset"]]) input.addEventListener("input", () => { store(key, input.value); shown(); });
  mute.addEventListener("change", () => { store("mute", mute.checked ? "1" : "0"); if (game) game.setMute(mute.checked); });
  shown();

  // ---- the pads diagram: lights when a pad is struck, so the pads can be tried before a song
  const padsBox = el("bt-pads"), layoutSelect = el("bt-layout");
  const padCells = [];
  function drawPads() {
    padsBox.textContent = "";
    for (let row = 3; row >= 0; --row) for (let col = 0; col < 4; ++col) {
      const pad = row * 4 + col, lane = LANES[laneOfPad(pad)], colour = lane && colourOf(laneOfPad(pad));
      const cell = document.createElement("span");
      cell.className = "bt-pad" + (lane ? "" : " off");
      if (lane) cell.style.setProperty("--c", colour);
      cell.textContent = pad + 1;
      padsBox.appendChild(cell);
      padCells[pad] = cell;
    }
    el("bt-map-word").textContent = T(LAYOUTS[layout].legend);
    layoutSelect.value = layout;
  }
  const setLayout = which => { layout = which === "bt" ? "bt" : "mpc"; store("layout", layout); drawPads(); };
  for (const [key, l] of Object.entries(LAYOUTS)) layoutSelect.add(new Option(T(l.name), key));
  layoutSelect.addEventListener("change", () => setLayout(layoutSelect.value));
  drawPads();
  // Asked as a song starts: which pads the drums are on. Resolves true to play, false when cancelled.
  function askLayout() {
    const box = el("bt-ask");
    if (!box.showModal) return Promise.resolve(true);
    const buttons = box.querySelectorAll("[data-layout]");
    buttons.forEach(b => { b.textContent = T(LAYOUTS[b.dataset.layout].name); b.classList.toggle("quiet", b.dataset.layout !== layout); });
    return new Promise(done => {
      const finish = ok => { box.close(); done(ok); };
      buttons.forEach(b => { b.onclick = () => { setLayout(b.dataset.layout); finish(true); }; });
      el("bt-ask-cancel").onclick = () => finish(false);
      box.oncancel = e => { e.preventDefault(); finish(false); };
      box.showModal();
      box.querySelector('[data-layout="' + layout + '"]').focus();
    });
  }
  const flash = pad => { const c = padCells[pad]; if (!c) return; c.classList.remove("hit"); void c.offsetWidth; c.classList.add("hit"); };

  // ---- the MPC's clock: offset (µs) from the reply with the shortest round trip in the last minute
  let clockSamples = [], clockOffset = null; // mpc_us - page_us
  const noteClock = (mpcNow, sent, came) => {
    const rtt = came - sent, at = performance.now();
    clockSamples.push({rtt, off: mpcNow - (sent + came) / 2 * 1000, at});
    clockSamples = clockSamples.filter(s => at - s.at < 60000);
    clockOffset = clockSamples.reduce((a, b) => (b.rtt < a.rtt ? b : a)).off;
  };
  const pageMsOf = mpcUs => (mpcUs - clockOffset) / 1000;

  // ---- the pads, polled from the MPC (GET /pads waits up to 150 ms for a hit)
  let since = 0, polling = true, firstPoll = true, padSeen = false;
  const STOP_BUTTON = 100, PLAY_BUTTON = 101; // the MPC's STOP and PLAY, among the pads (web_app.h): pause, resume
  const linkState = (state, word) => { el("bt-link").dataset.state = state; el("bt-link-word").textContent = T(word); };
  async function poll() {
    while (polling) {
      const sent = performance.now();
      let data = null;
      try {
        const r = await fetch("/pads?since=" + since, {cache: "no-store"});
        if (r.ok) data = await r.json();
      } catch (e) {}
      const came = performance.now();
      if (!data) { linkState("off", "Pads : MPC introuvable"); await new Promise(f => setTimeout(f, 1000)); continue; }
      if (!padSeen) linkState("wait", "Pads : tape un pad pour tester");
      noteClock(data.now, sent, came);
      if (firstPoll) { firstPoll = false; since = data.next; continue; } // hits from before the page opened are old
      since = data.next;
      if (data.hits.length && !padSeen) { padSeen = true; linkState("on", "Pads : connectés"); }
      for (const [pad, velocity, at] of data.hits) {
        if (pad === STOP_BUTTON || pad === PLAY_BUTTON) { if (game) game.pause(pad === STOP_BUTTON ? !game.paused : false); continue; }
        flash(pad);
        if (!game || laneOfPad(pad) < 0) continue;
        game.sound(LAYOUTS[layout].voices[pad], velocity);
        game.hit(laneOfPad(pad), pageMsOf(at), velocity);
      }
    }
  }
  window.perfectosBusy = true; // app.js asks no /status meanwhile: the MPC answers one request at a time
  poll();

  // ---- the keyboard
  document.addEventListener("keydown", e => {
    if (e.repeat || e.target.closest("input, select, textarea")) return;
    const lane = LANES.findIndex(l => l.key === e.key.toLowerCase());
    if (lane < 0 || !game) return;
    e.preventDefault();
    game.sound(["kick", "red", "yellow", "blue", "orange"][lane], 100);
    game.hit(lane, performance.now(), 100);
  });

  // ---- the card
  const list = async path => { const r = await fetch("/list?path=" + encodeURIComponent(path), {cache: "no-store"}); if (!r.ok) throw new Error(r.status); return (await r.json()).entries; };
  const file = path => "/file?path=" + encodeURIComponent(path);
  const parseIni = text => { const o = {}; for (const line of text.split(/\r?\n/)) { const m = line.match(/^\s*([^=;#\[]+?)\s*=\s*(.*?)\s*$/); if (m) o[m[1].toLowerCase()] = m[2]; } return o; };

  async function loadSongs() {
    const ul = el("bt-list");
    ul.innerHTML = "";
    const note = el("bt-songs-note");
    note.textContent = T("Chargement…");
    let folders;
    try { folders = (await list(SONGS)).filter(e => e.dir); }
    catch (e) { note.textContent = T(String(e.message) === "409" ? "Pas de carte SD dans le MPC, ou la carte est prêtée à l'ordinateur." : "Aucun morceau dans BeatTrain/Songs."); return; }
    note.textContent = folders.length ? T("Les morceaux viennent du dossier BeatTrain/Songs de la carte.") : T("Aucun morceau dans BeatTrain/Songs.");
    for (const f of folders) {
      const path = SONGS + "/" + f.name;
      const li = document.createElement("li");
      li.innerHTML = '<img class="bt-art" alt="" hidden><div class="bt-song"><b></b><span class="aside"></span></div><button class="quiet bt-cover" type="button"></button><button class="quiet bt-del" type="button"></button><button class="bt-play" type="button"></button>';
      li.querySelector("b").textContent = f.name;
      li.querySelector(".bt-play").textContent = T("Jouer");
      li.querySelector(".bt-del").textContent = T("Supprimer");
      li.querySelector(".bt-del").addEventListener("click", () => removeSong(path, f.name));
      li.querySelector(".bt-cover").textContent = T("Vignette");
      li.querySelector(".bt-cover").addEventListener("click", () => setCover(path, li.querySelector(".bt-art")));
      ul.appendChild(li);
      let ini = {};
      try { const r = await fetch(file(path + "/song.ini"), {cache: "no-store"}); if (r.ok) ini = parseIni(await r.text()); } catch (e) {}
      if (ini.name) li.querySelector("b").textContent = ini.name + (ini.artist ? " · " + ini.artist : "");
      try { // the song's picture, album.jpg or album.png as Clone Hero names it
        const art = (await list(path)).find(e => !e.dir && /^album\.(jpe?g|png)$/i.test(e.name));
        if (art) { const img = li.querySelector(".bt-art"); img.src = file(path + "/" + art.name); img.hidden = false; }
      } catch (e) {}
      const best = store("best." + path);
      li.querySelector(".aside").textContent = best ? T("Meilleur score") + " " + (+best).toLocaleString() : (ini.charter || "");
      li.querySelector(".bt-play").addEventListener("click", () => start(path, ini, li.querySelector("b").textContent));
    }
  }
  // Supprimer: the song's whole folder in BeatTrain/Songs (its chart, audio and sounds), once asked
  async function removeSong(path, name) {
    if (!confirm(T("Supprimer ce morceau de la carte ?") + "\n\n" + path)) return;
    const r = await fetch("/delete?path=" + encodeURIComponent(path), {method: "POST", headers: {"X-Melodee": "1"}});
    if (!r.ok) { let why = r.status; try { why = (await r.json()).error || why; } catch (e) {} alert(T("Impossible de supprimer :") + " " + why); }
    loadSongs();
  }
  el("bt-reload").addEventListener("click", loadSongs);

  // Vignette: a picture from the computer as the song's album.jpg (as Clone Hero names it), cut square from its
  // middle and made 512 pixels a side; the song's album.jpg or album.png before it goes.
  function setCover(path, img) {
    const input = document.createElement("input");
    input.type = "file"; input.accept = "image/*";
    input.addEventListener("change", async () => {
      const picked = input.files[0];
      if (!picked) return;
      let jpeg;
      try {
        const bitmap = await createImageBitmap(picked);
        const side = Math.min(bitmap.width, bitmap.height), size = 512;
        const c = document.createElement("canvas");
        c.width = c.height = size;
        c.getContext("2d").drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size);
        jpeg = await new Promise(done => c.toBlob(done, "image/jpeg", 0.88));
        if (!jpeg) throw new Error();
      } catch (e) { alert(T("Pas une image lisible.")); return; }
      try {
        for (const e of await list(path))
          if (!e.dir && /^album\.(jpe?g|png)$/i.test(e.name))
            await fetch("/delete?path=" + encodeURIComponent(path + "/" + e.name), {method: "POST", headers: {"X-Melodee": "1"}});
        const r = await fetch("/upload?path=" + encodeURIComponent(path) + "&name=album.jpg",
          {method: "POST", headers: {"X-Melodee": "1", "Content-Type": "application/octet-stream"}, body: jpeg});
        if (!r.ok) { let why = r.status; try { why = (await r.json()).error || why; } catch (e) {} throw new Error(why); }
        img.src = file(path + "/album.jpg") + "&t=" + Date.now();
        img.hidden = false;
      } catch (e) { alert(T("Impossible d'enregistrer la vignette :") + " " + (e.message || e)); }
    });
    input.click();
  }

  // ---- a Standard MIDI File: its drum notes (track PART DRUMS) in seconds, the tempo map applied
  function readMidi(buf) {
    const d = new DataView(buf);
    let at = 0;
    const str = n => { let s = ""; for (let i = 0; i < n; ++i) s += String.fromCharCode(d.getUint8(at + i)); at += n; return s; };
    const u32 = () => { const v = d.getUint32(at); at += 4; return v; };
    const u16 = () => { const v = d.getUint16(at); at += 2; return v; };
    const vlq = () => { let v = 0, b; do { b = d.getUint8(at++); v = (v << 7) | (b & 0x7f); } while (b & 0x80); return v; };
    if (str(4) !== "MThd") throw new Error("not a MIDI file");
    const headLen = u32(); u16(); const count = u16(); const division = u16(); at += headLen - 6;
    if (division & 0x8000) throw new Error("SMPTE time");
    const tempos = [{tick: 0, us: 500000}], tracks = [];
    for (let t = 0; t < count && at < d.byteLength; ++t) {
      if (str(4) !== "MTrk") break;
      const end = u32() + at;
      let tick = 0, running = 0, name = "";
      const notes = [];
      while (at < end) {
        tick += vlq();
        let status = d.getUint8(at);
        if (status & 0x80) ++at; else status = running;
        if (status === 0xff) {
          const type = d.getUint8(at++), len = vlq();
          if (type === 0x03) name = str(len);
          else { if (type === 0x51 && len === 3) tempos.push({tick, us: (d.getUint8(at) << 16) | (d.getUint8(at + 1) << 8) | d.getUint8(at + 2)}); at += len; }
        } else if (status === 0xf0 || status === 0xf7) { at += vlq(); }
        else {
          running = status;
          const kind = status & 0xf0, a = d.getUint8(at++), b = (kind === 0xc0 || kind === 0xd0) ? 0 : d.getUint8(at++);
          if (kind === 0x90 && b > 0) notes.push({tick, key: a, velocity: b});
        }
      }
      at = end;
      tracks.push({name, notes});
    }
    tempos.sort((a, b) => a.tick - b.tick);
    const seconds = tick => { // the tempo map, segment by segment
      let s = 0;
      for (let i = 0; i < tempos.length; ++i) {
        const from = tempos[i].tick, to = i + 1 < tempos.length ? Math.min(tempos[i + 1].tick, tick) : tick;
        if (from >= tick) break;
        if (to > from) s += (to - from) / division * tempos[i].us / 1e6; // a tempo at the same tick as the next: none
      }
      return s;
    };
    const firstTempo = tempos.filter(t => t.tick === 0).pop().us; // the song's tempo at its start (unstack())
    return {tracks, seconds, firstTempo};
  }
  // The five drum notes of a difficulty: Expert 96..100 (95 the second kick), Hard 84.., Medium 72.., Easy 60..
  function drumChart(midi, level) {
    const track = midi.tracks.find(t => /PART DRUMS/i.test(t.name)) || midi.tracks.find(t => t.notes.some(n => n.key >= 60 && n.key <= 100));
    if (!track) return [];
    const base = [60, 72, 84, 96][level];
    const out = [];
    for (const n of track.notes) {
      let lane = n.key - base;
      if (level === 3 && n.key === 95) lane = 0;
      if (lane >= 0 && lane <= 4) out.push({t: midi.seconds(n.tick), lane, judged: false});
    }
    return out.sort((a, b) => a.t - b.t);
  }

  // Two notes of a lane closer than a pad can be struck twice (under 0.7 of a sixteenth at the song's first tempo,
  // 80 ms at least): one hit read twice, or a run nobody plays; the first stays. In place.
  function unstack(notes, midi) {
    const bpm = 60e6 / (midi.firstTempo || 500000), apart = Math.max(0.08, 0.7 * 15 / bpm);
    const last = {};
    let kept = 0;
    for (const n of notes) {
      if (last[n.lane] !== undefined && n.t - last[n.lane] < apart) continue;
      last[n.lane] = n.t;
      notes[kept++] = n;
    }
    notes.length = kept;
  }

  // ---- a game
  let game = null, audio = null;
  const canvas = el("bt-canvas"), g = canvas.getContext("2d");

  // The song's kit on the MPC, its pads on the layout's bank (A: kick on pad 1, G: kick on pad 5): the bank only
  // when the kit is the open project, else the kit loaded as Morceau → Kit's Load does (the open project saved first).
  async function kitOnMpc(name) {
    const bank = layout === "bt" ? "G" : "A", post = url => fetch(url, {method: "POST", headers: {"X-Melodee": "1"}}).catch(() => null);
    let project = {};
    try { const r = await fetch("/project", {cache: "no-store"}); if (r.ok) project = await r.json(); } catch (e) { return; }
    if (project.name === name) { await post("/songkit/bank?bank=" + bank); return; }
    if (project.dirty && !project.saved && !confirm(T("Charger le kit du morceau sur la MPC ? Le projet en cours n'a jamais été enregistré."))) return;
    await post("/songkit/load?name=" + encodeURIComponent(name) + "&save=" + (project.dirty && project.saved ? 1 : 0) + "&bank=" + bank);
  }

  async function start(path, ini, title) {
    const entries = await list(path);
    const mid = entries.find(e => /^notes\.midi?$/i.test(e.name));
    if (!mid) { alert(T("Pas de notes.mid dans ce dossier.")); return; }
    if (!(await askLayout())) return;
    await kitOnMpc(path.split("/").pop());
    const sounds = entries.filter(e => !e.dir && /\.(ogg|opus|mp3|wav)$/i.test(e.name) && !/^preview\./i.test(e.name));
    if (!sounds.length) { alert(T("Pas de son lisible dans ce dossier.")); return; }
    el("bt-list").querySelectorAll("button").forEach(b => { b.disabled = true; });
    try {
      const midi = readMidi(await (await fetch(file(path + "/" + mid.name))).arrayBuffer());
      const notes = drumChart(midi, +diff.value).filter(n => !simple.checked || n.lane <= 1); // Beginner: the kick and the snare
      if (layout === "mpc") for (const n of notes) if (n.lane === 3) n.lane = 4; // kick on pad 1: four columns, the toms with the cymbals
      unstack(notes, midi);
      last = {path, ini, title};
      if (!notes.length) { alert(T("Pas de partition de batterie à ce niveau.")); return; }
      audio = audio || new (window.AudioContext || window.webkitAudioContext)({latencyHint: "interactive"});
      await audio.resume();
      const tracks = [];
      for (const s of sounds) {
        const buf = await audio.decodeAudioData(await (await fetch(file(path + "/" + s.name))).arrayBuffer());
        tracks.push({buf, drums: /^drums/i.test(s.name)});
      }
      const hits = {}; // the pad sounds: sounds/<voice>.wav (or .ogg, .mp3)
      if (entries.some(e => e.dir && /^sounds$/i.test(e.name))) {
        const dir = entries.find(e => e.dir && /^sounds$/i.test(e.name)).name;
        for (const e of await list(path + "/" + dir)) {
          const m = e.name.match(/^(\w+)\.(wav|ogg|mp3)$/i);
          if (e.dir || !m || !VOICES.includes(m[1].toLowerCase()) || hits[m[1].toLowerCase()]) continue;
          try { hits[m[1].toLowerCase()] = await audio.decodeAudioData(await (await fetch(file(path + "/" + dir + "/" + e.name))).arrayBuffer()); } catch (err) {}
        }
      }
      game = window.btGame = new Game(path, title, notes, tracks, (+ini.delay || 0) / 1000, hits);
    } catch (e) { alert(String(e.message || e)); }
    finally { el("bt-list").querySelectorAll("button").forEach(b => { b.disabled = false; }); }
  }

  class Game {
    constructor(path, title, notes, tracks, delay, hits) {
      this.path = path; this.title = title; this.notes = notes; this.delay = delay; this.tracks = tracks; this.hits = hits || {};
      this.score = 0; this.combo = 0; this.best = 0; this.counts = {Perfect: 0, Bien: 0, Juste: 0, "Raté": 0};
      this.judged = 0; this.points = 0; this.pops = []; this.flashes = [0, 0, 0, 0, 0]; this.next = 0;
      this.length = Math.max(notes[notes.length - 1].t + 2, ...tracks.map(t => t.buf.duration));
      this.startAt = audio.currentTime + 3; // three seconds to get ready
      this.sources = []; this.drumGain = audio.createGain(); this.drumGain.connect(audio.destination);
      this.setMute(mute.checked);
      for (const t of tracks) {
        const src = audio.createBufferSource();
        src.buffer = t.buf;
        src.connect(t.drums ? this.drumGain : audio.destination);
        src.start(this.startAt);
        this.sources.push(src);
      }
      el("bt-setup").hidden = true; el("bt-result").hidden = true; el("bt-stage").hidden = false;
      this.frame = this.frame.bind(this);
      requestAnimationFrame(this.frame);
    }
    setMute(on) { this.drumGain.gain.value = on ? 0 : 1; }
    // Paused: the song's audio stops where it is (the audio clock with it), the notes wait; again to go on.
    pause(on) {
      if (this.over || on === !!this.paused) return;
      if (on) { this.pausedAt = this.songAt(performance.now()); this.paused = true; audio.suspend(); }
      else { this.paused = false; audio.resume(); }
      el("bt-pause").textContent = T(on ? "Reprendre" : "Pause");
    }
    // A pad's sound from the song's sounds/ folder, as loud as it was struck; orange and green stand in for each other
    sound(voice, velocity) {
      if (!padSounds.checked || this.over || !voice) return;
      const buf = this.hits[voice] || (voice === "orange" && this.hits.green) || (voice === "green" && this.hits.orange);
      if (!buf) return;
      const src = audio.createBufferSource(), gain = audio.createGain();
      src.buffer = buf; gain.gain.value = Math.max(0.15, Math.min(1, velocity / 127));
      src.connect(gain); gain.connect(audio.destination); src.start();
    }
    // The song's second heard at page time `ms`: the audio clock where the speakers are, then the chart's delay and
    // the player's own offset.
    // After a pause the output timestamp can be stale (its context time held while suspended): one that strays
    // from the audio clock is not taken, or the whole pause would count as song time and its notes as missed.
    songAt(ms) {
      let ctx = audio.currentTime - (audio.outputLatency || audio.baseLatency || 0) + (ms - performance.now()) / 1000;
      const ts = audio.state === "running" && audio.getOutputTimestamp ? audio.getOutputTimestamp() : null;
      if (ts && ts.performanceTime > 0) {
        const stamped = ts.contextTime + (ms - ts.performanceTime) / 1000;
        if (Math.abs(stamped - ctx) < 0.25) ctx = stamped;
      }
      return ctx - this.startAt - this.delay - (+offset.value) / 1000;
    }
    hit(lane, ms, velocity) {
      if (this.over || this.paused) return;
      this.flashes[lane] = performance.now();
      const t = this.songAt(ms);
      let best = null;
      for (let i = this.next; i < this.notes.length; ++i) {
        const n = this.notes[i];
        if (n.t - t > MISS) break;
        if (n.judged || n.lane !== lane) continue;
        if (Math.abs(n.t - t) <= MISS && (!best || Math.abs(n.t - t) < Math.abs(best.t - t))) best = n;
      }
      if (!best) return; // a hit with no note: no points, no penalty
      const dt = Math.abs(best.t - t);
      const [, word, pts] = WINDOWS.find(w => dt <= w[0]);
      best.judged = true;
      this.combo += 1; this.best = Math.max(this.best, this.combo);
      this.score += pts * this.mult(); this.counts[word] += 1; this.judged += 1; this.points += pts;
      this.pops.push({lane, word, at: performance.now(), early: best.t > t});
    }
    mult() { return Math.min(4, 1 + Math.floor(this.combo / 10)); }
    miss(n) {
      n.judged = true; this.combo = 0; this.counts["Raté"] += 1; this.judged += 1;
      this.pops.push({lane: n.lane, word: "Raté", at: performance.now()});
    }
    frame() {
      if (this.over) return;
      const now = performance.now();
      if (this.paused) { this.draw(this.pausedAt, now); requestAnimationFrame(this.frame); return; }
      const t = this.songAt(now);
      while (this.next < this.notes.length && this.notes[this.next].judged) ++this.next;
      for (let i = this.next; i < this.notes.length && this.notes[i].t < t - MISS; ++i) if (!this.notes[i].judged) this.miss(this.notes[i]);
      this.draw(t, now);
      el("bt-score").textContent = this.score.toLocaleString();
      el("bt-combo").textContent = this.combo;
      el("bt-mult").textContent = "x" + this.mult();
      el("bt-acc").textContent = this.judged ? Math.round(100 * this.points / (300 * this.judged)) + " %" : "–";
      if (t > this.length) { this.finish(true); return; }
      requestAnimationFrame(this.frame);
    }
    draw(t, now) {
      const W = canvas.width, H = canvas.height, strike = H - 84, ahead = 2.4 / (+speed.value);
      const cols = COLUMNS[layout], count = cols.lanes.length, bar = cols.bar !== undefined;
      const lw = Math.min(110, (W - 80) / count), x0 = (W - lw * count) / 2;
      const column = lane => cols.lanes.indexOf(lane); // -1: the kick's bar
      const xOf = lane => x0 + (column(lane) + 0.5) * lw;
      g.clearRect(0, 0, W, H);
      g.fillStyle = "#131316"; g.fillRect(x0, 0, lw * count, H);
      for (let i = 1; i < count; ++i) { g.fillStyle = "#2B2B2D"; g.fillRect(x0 + i * lw, 0, 1, H); }
      // the strike line and the targets, each with its pads' numbers under it
      g.textAlign = "center"; g.font = "600 14px Inter, system-ui, sans-serif";
      if (bar) {
        g.fillStyle = LANES[0].colour; g.globalAlpha = now - this.flashes[0] < 120 ? 1 : 0.35; g.fillRect(x0, strike - 3, lw * count, 6); g.globalAlpha = 1;
        g.fillStyle = LANES[0].colour; g.fillText(T("Pad") + " " + cols.bar, x0 + lw * count + 30, strike + 5);
      } else { g.fillStyle = "#2B2B2D"; g.fillRect(x0, strike - 1, lw * count, 2); }
      cols.lanes.forEach((l, i) => {
        const cx = x0 + (i + 0.5) * lw, lit = now - this.flashes[l] < 120;
        g.strokeStyle = colourOf(l); g.lineWidth = 3; g.globalAlpha = lit ? 1 : 0.6;
        g.beginPath(); g.arc(cx, strike, lw * 0.32, 0, Math.PI * 2); g.stroke();
        if (lit) { g.fillStyle = colourOf(l); g.globalAlpha = 0.35; g.fill(); }
        g.globalAlpha = 1;
        g.fillStyle = "#989898"; g.fillText(cols.pads[i], cx, strike + lw * 0.32 + 22);
      });
      // the notes coming down: kicks as bars across, the colours as discs
      for (let i = this.next; i < this.notes.length; ++i) {
        const n = this.notes[i];
        if (n.t > t + ahead) break;
        if (n.judged) continue;
        const y = strike - (n.t - t) / ahead * strike;
        g.fillStyle = colourOf(n.lane);
        if (column(n.lane) < 0) g.fillRect(x0 + 4, y - 4, lw * count - 8, 8);
        else { g.beginPath(); g.arc(xOf(n.lane), y, lw * 0.28, 0, Math.PI * 2); g.fill(); }
      }
      // the words for the last hits
      g.font = "600 18px Inter, system-ui, sans-serif";
      this.pops = this.pops.filter(p => now - p.at < 600);
      for (const p of this.pops) {
        const age = (now - p.at) / 600, cx = column(p.lane) < 0 ? W / 2 : xOf(p.lane);
        g.globalAlpha = 1 - age; g.fillStyle = p.word === "Raté" ? "#FF4848" : "#F2F2F2";
        g.fillText(T(p.word), cx, strike - 50 - age * 30);
      }
      g.globalAlpha = 1;
      if (this.paused) {
        g.fillStyle = "rgba(16, 16, 18, .72)"; g.fillRect(0, 0, W, H); g.fillStyle = "#F2F2F2";
        g.font = "600 48px Inter, system-ui, sans-serif"; g.fillText(T("Pause"), W / 2, H / 2);
        g.font = "500 16px Inter, system-ui, sans-serif"; g.fillStyle = "#C5C5C5"; g.fillText(T("STOP ou PLAY du MPC pour reprendre"), W / 2, H / 2 + 36);
      }
      if (t < 0 && !this.paused) { g.font = "600 64px Inter, system-ui, sans-serif"; g.fillStyle = "#F2F2F2"; g.fillText(String(Math.ceil(-t)), W / 2, H / 2); }
    }
    finish(ended) {
      this.over = true;
      for (const s of this.sources) { try { s.stop(); } catch (e) {} }
      if (ended) { const best = +(store("best." + this.path) || 0); if (this.score > best) store("best." + this.path, this.score); }
      el("bt-stage").hidden = true; el("bt-result").hidden = false;
      el("bt-result-title").textContent = this.title + " · " + T(ended ? "Fin du morceau" : "Arrêté");
      const acc = this.judged ? Math.round(100 * this.points / (300 * this.judged)) + " %" : "–";
      const rows = [["Score", this.score.toLocaleString()], ["Précision", acc], ["Série max", this.best], ["Perfect", this.counts.Perfect],
        ["Bien", this.counts.Bien], ["Juste", this.counts.Juste], ["Raté", this.counts["Raté"]]];
      el("bt-stats").innerHTML = rows.map(([k, v]) => '<div class="card"><span class="label">' + T(k) + '</span><span class="value">' + v + "</span></div>").join("");
      // 80 % and up at the end: the next step, the other pads first, then the level above
      const good = ended && this.judged && 100 * this.points / (300 * this.judged) >= 80;
      const step = !good ? "" : simple.checked ? "pads" : +diff.value < 3 ? "level" : "";
      el("bt-next").hidden = !step;
      el("bt-next-word").textContent = step === "pads" ? T("Bravo ! Ajoute maintenant les autres pads.") : T("Bravo ! Essaie le niveau au-dessus.");
      el("bt-up").textContent = step === "pads" ? T("Tous les pads") : T("Niveau suivant");
      el("bt-up").dataset.step = step;
    }
  }
  // Rejouer: the same chart and audio, the drums stem kept apart again
  el("bt-again").addEventListener("click", () => {
    if (!game) return;
    const old = game;
    game = new Game(old.path, old.title, old.notes.map(n => ({...n, judged: false})), old.tracks, old.delay, old.hits);
  });
  el("bt-up").addEventListener("click", () => {
    if (el("bt-up").dataset.step === "pads") { simple.checked = false; store("simple", "0"); }
    else { diff.value = String(Math.min(3, +diff.value + 1)); store("diff", diff.value); }
    el("bt-result").hidden = true;
    if (last) start(last.path, last.ini, last.title);
  });
  el("bt-back").addEventListener("click", () => { game = null; el("bt-result").hidden = true; el("bt-setup").hidden = false; loadSongs(); });
  el("bt-stop").addEventListener("click", () => { if (game) { if (game.paused) game.pause(false); game.finish(false); } });
  el("bt-pause").addEventListener("click", () => { if (game) game.pause(!game.paused); });

  loadSongs();
});
