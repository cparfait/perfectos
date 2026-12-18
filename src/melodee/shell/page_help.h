// SPDX-License-Identifier: AGPL-3.0-only
#pragma once
#include "melodee/shell/settings.h"
#include "melodee/shell/ui_state.h"
#include <array>
#include <cstdint>

// Perfect'OS: HELP, the page's four first things to know, for beginners. The MENU (the encoder held) shows it on B2,
// after HERE when the page has one (shell/menu.cpp, pages/menu_sheet.cpp). In the lessons' language. Each line is a card: a name and what to do, short enough
// for the card. The gestures are those of the guide (docs/fr/premiers-pas).
namespace melodee {

struct HelpCard { const char* name; const char* line; };
constexpr unsigned help_cards = 4;
using PageHelp = std::array<HelpCard, help_cards>;

// `language`: the lessons' (Settings::language, shell/settings.h language_codes' order). UTF-8.
inline const PageHelp& page_help(PageId page, unsigned language) {
    static const PageHelp stage[language_count] {
        {{{"Play", "STRIKE THE PADS"}, {"Banks", "PAD BANK: A TO H"}, {"Another kit", "SAMPLE SELECT"}, {"Record", "SEQ RECORD, PLAY"}}},
        {{{"Jouer", "FRAPPE LES PADS"}, {"Banques", "PAD BANK : A À H"}, {"Autre kit", "SAMPLE SELECT"}, {"Enregistrer", "SEQ RECORD, PLAY"}}},
        {{{"Spielen", "SCHLAG DIE PADS"}, {"Bänke", "PAD BANK: A BIS H"}, {"Anderes Kit", "SAMPLE SELECT"}, {"Aufnehmen", "SEQ RECORD, PLAY"}}},
        {{{"Suona", "COLPISCI I PAD"}, {"Banchi", "PAD BANK: DA A A H"}, {"Altro kit", "SAMPLE SELECT"}, {"Registra", "SEQ RECORD, PLAY"}}},
        {{{"Tocar", "GOLPEA LOS PADS"}, {"Bancos", "PAD BANK: DE A A H"}, {"Otro kit", "SAMPLE SELECT"}, {"Grabar", "SEQ RECORD, PLAY"}}},
        {{{"Graj", "UDERZAJ W PADY"}, {"Banki", "PAD BANK: OD A DO H"}, {"Inny zestaw", "SAMPLE SELECT"}, {"Nagraj", "SEQ RECORD, PLAY"}}},
        {{{"演奏", "敲击打击垫"}, {"库", "PAD BANK：A 到 H"}, {"换鼓组", "SAMPLE SELECT"}, {"录制", "SEQ RECORD, PLAY"}}},
        {{{"演奏する", "パッドをたたく"}, {"バンク", "PAD BANK：A から H"}, {"別のキット", "SAMPLE SELECT"}, {"録音する", "SEQ RECORD, PLAY"}}},
        {{{"연주", "패드를 쳐요"}, {"뱅크", "PAD BANK: A~H"}, {"다른 킷", "SAMPLE SELECT"}, {"녹음", "SEQ RECORD, PLAY"}}},
        {{{"Spelen", "SLA OP DE PADS"}, {"Banks", "PAD BANK: A TOT H"}, {"Andere kit", "SAMPLE SELECT"}, {"Opnemen", "SEQ RECORD, PLAY"}}},
        {{{"Играть", "БЕЙТЕ ПО ПЭДАМ"}, {"Банки", "PAD BANK: ОТ A ДО H"}, {"Другой кит", "SAMPLE SELECT"}, {"Запись", "SEQ RECORD, PLAY"}}},
        {{{"Грайте", "БИЙТЕ ПО ПЕДАХ"}, {"Банки", "PAD BANK: ВІД A ДО H"}, {"Інший кіт", "SAMPLE SELECT"}, {"Запис", "SEQ RECORD, PLAY"}}},
        {{{"Tocar", "BATE NOS PADS"}, {"Bancos", "PAD BANK: DE A A H"}, {"Outro kit", "SAMPLE SELECT"}, {"Gravar", "SEQ RECORD, PLAY"}}}};
    static const PageHelp browser[language_count] {
        {{{"Browse", "TURN, THEN PUSH"}, {"Card or MPC", "B3: CARD, INTERNAL"}, {"Listen", "B2: PREVIEW"}, {"Close", "SAMPLE SELECT"}}},
        {{{"Parcourir", "TOURNE, POUSSE"}, {"Carte ou MPC", "B3 : CARTE, INTERNE"}, {"Écouter", "B2 : PREVIEW"}, {"Fermer", "SAMPLE SELECT"}}},
        {{{"Blättern", "DREHEN, DRÜCKEN"}, {"Karte, MPC", "B3: KARTE, INTERN"}, {"Anhören", "B2: PREVIEW"}, {"Schließen", "SAMPLE SELECT"}}},
        {{{"Sfoglia", "GIRA, POI PREMI"}, {"Scheda o MPC", "B3: SCHEDA, INTERNA"}, {"Ascolta", "B2: PREVIEW"}, {"Chiudi", "SAMPLE SELECT"}}},
        {{{"Explorar", "GIRA Y PULSA"}, {"Tarjeta o MPC", "B3: TARJETA, INTERNA"}, {"Escuchar", "B2: PREVIEW"}, {"Cerrar", "SAMPLE SELECT"}}},
        {{{"Przeglądaj", "OBRÓĆ, WCIŚNIJ"}, {"Karta lub MPC", "B3: KARTA, PAMIĘĆ"}, {"Posłuchaj", "B2: PREVIEW"}, {"Zamknij", "SAMPLE SELECT"}}},
        {{{"浏览", "转动，再按下"}, {"存储卡或 MPC", "B3：卡、内置"}, {"试听", "B2：PREVIEW"}, {"关闭", "SAMPLE SELECT"}}},
        {{{"探す", "回して押す"}, {"カードか MPC", "B3：カード、内蔵"}, {"試聴する", "B2：PREVIEW"}, {"閉じる", "SAMPLE SELECT"}}},
        {{{"찾아보기", "돌리고 눌러요"}, {"카드 또는 MPC", "B3: 카드, 내장"}, {"미리 듣기", "B2: PREVIEW"}, {"닫기", "SAMPLE SELECT"}}},
        {{{"Bladeren", "DRAAI, DAN DRUK"}, {"Kaart of MPC", "B3: CARD, INTERNAL"}, {"Beluisteren", "B2: PREVIEW"}, {"Sluiten", "SAMPLE SELECT"}}},
        {{{"Обзор", "ВРАЩАЙТЕ, НАЖМИТЕ"}, {"Карта или MPC", "B3: CARD, INTERNAL"}, {"Послушать", "B2: PREVIEW"}, {"Закрыть", "SAMPLE SELECT"}}},
        {{{"Огляд", "КРУТІТЬ, НАТИСНІТЬ"}, {"Карта чи MPC", "B3: CARD, INTERNAL"}, {"Слухайте", "B2: PREVIEW"}, {"Закрийте", "SAMPLE SELECT"}}},
        {{{"Navegar", "RODA, DEPOIS PRIME"}, {"Cartão ou MPC", "B3: CARD, INTERNAL"}, {"Ouvir", "B2: PREVIEW"}, {"Fechar", "SAMPLE SELECT"}}}};
    static const PageHelp record[language_count] {
        {{{"Input", "K1: THE SOURCE"}, {"Start", "K2 FREE, A PAD"}, {"Stop", "THE PAD, OR STOP"}, {"Back", "SHIFT + PUSH"}}},
        {{{"Entrée", "K1 : LA SOURCE"}, {"Démarrer", "K2 FREE, UN PAD"}, {"Arrêter", "LE PAD, OU STOP"}, {"Retour", "SHIFT + POUSSER"}}},
        {{{"Eingang", "K1: DIE QUELLE"}, {"Start", "K2 FREE, EIN PAD"}, {"Stopp", "DAS PAD ODER STOP"}, {"Zurück", "SHIFT + DRÜCKEN"}}},
        {{{"Ingresso", "K1: LA SORGENTE"}, {"Avvia", "K2 FREE, UN PAD"}, {"Ferma", "IL PAD, O STOP"}, {"Indietro", "SHIFT + PREMI"}}},
        {{{"Entrada", "K1: LA FUENTE"}, {"Empezar", "K2 FREE, UN PAD"}, {"Parar", "EL PAD, O STOP"}, {"Volver", "SHIFT + PULSAR"}}},
        {{{"Wejście", "K1: ŹRÓDŁO"}, {"Start", "K2 FREE, PAD"}, {"Stop", "PAD ALBO STOP"}, {"Wróć", "SHIFT + WCIŚNIJ"}}},
        {{{"输入", "K1：音源"}, {"开始", "K2 FREE，敲垫"}, {"停止", "敲垫或按 STOP"}, {"返回", "SHIFT + 按转轮"}}},
        {{{"入力", "K1：ソース"}, {"始める", "K2 FREE、パッド"}, {"止める", "パッドか STOP"}, {"戻る", "SHIFT + 押す"}}},
        {{{"입력", "K1: 소스"}, {"시작", "K2 FREE, 패드"}, {"정지", "패드 또는 STOP"}, {"뒤로", "SHIFT + 누르기"}}},
        {{{"Ingang", "K1: DE BRON"}, {"Starten", "K2 FREE, EEN PAD"}, {"Stoppen", "DE PAD, OF STOP"}, {"Terug", "SHIFT + DRUK"}}},
        {{{"Вход", "K1: ИСТОЧНИК"}, {"Старт", "K2 FREE, ПЭД"}, {"Стоп", "ПЭД ИЛИ STOP"}, {"Назад", "SHIFT + НАЖАТЬ"}}},
        {{{"Вхід", "K1: ДЖЕРЕЛО"}, {"Старт", "K2 FREE, ПЕД"}, {"Стоп", "ПЕД АБО STOP"}, {"Назад", "SHIFT + НАТИСНІТЬ"}}},
        {{{"Entrada", "K1: A FONTE"}, {"Início", "K2 FREE, UM PAD"}, {"Parar", "O PAD OU STOP"}, {"Voltar", "SHIFT + PREMIR"}}}};
    static const PageHelp chop[language_count] {
        {{{"Slices", "THE PADS PLAY THEM"}, {"Pick", "STRIKE A PAD"}, {"Record", "SEQ RECORD"}, {"Back", "CHOP: BACK TO TRIM"}}},
        {{{"Tranches", "LES PADS LES JOUENT"}, {"Choisir", "FRAPPE UN PAD"}, {"Enregistrer", "SEQ RECORD"}, {"Retour", "CHOP : VERS TRIM"}}},
        {{{"Slices", "DIE PADS SPIELEN SIE"}, {"Auswählen", "SCHLAG EIN PAD"}, {"Aufnehmen", "SEQ RECORD"}, {"Zurück", "CHOP: ZU TRIM"}}},
        {{{"Slice", "I PAD LE SUONANO"}, {"Scegli", "COLPISCI UN PAD"}, {"Registra", "SEQ RECORD"}, {"Indietro", "CHOP: VERSO TRIM"}}},
        {{{"Slices", "LOS PADS LOS TOCAN"}, {"Elegir", "GOLPEA UN PAD"}, {"Grabar", "SEQ RECORD"}, {"Volver", "CHOP: A TRIM"}}},
        {{{"Kawałki", "GRAJĄ JE PADY"}, {"Wybierz", "UDERZ W PAD"}, {"Nagraj", "SEQ RECORD"}, {"Wróć", "CHOP: DO TRIM"}}},
        {{{"切片", "用打击垫演奏"}, {"选择", "敲一个打击垫"}, {"录制", "SEQ RECORD"}, {"返回", "CHOP：回 TRIM"}}},
        {{{"スライス", "パッドで鳴らす"}, {"選ぶ", "パッドをたたく"}, {"録音する", "SEQ RECORD"}, {"戻る", "CHOP：TRIM へ"}}},
        {{{"슬라이스", "패드로 연주해요"}, {"고르기", "패드를 쳐요"}, {"녹음", "SEQ RECORD"}, {"뒤로", "CHOP: TRIM으로"}}},
        {{{"Slices", "DE PADS SPELEN ZE"}, {"Kiezen", "SLA OP EEN PAD"}, {"Opnemen", "SEQ RECORD"}, {"Terug", "CHOP: TERUG NAAR TRIM"}}},
        {{{"Чопы", "ИХ ИГРАЮТ ПЭДЫ"}, {"Выбор", "УДАРЬТЕ ПО ПЭДУ"}, {"Запись", "SEQ RECORD"}, {"Назад", "CHOP: НАЗАД В TRIM"}}},
        {{{"Чопи", "ГРАЮТЬ ПЕДИ"}, {"Виберіть", "БИЙТЕ ПО ПЕДУ"}, {"Запис", "SEQ RECORD"}, {"Назад", "CHOP: ДО TRIM"}}},
        {{{"Chops", "OS PADS TOCAM-NOS"}, {"Escolher", "BATE NUM PAD"}, {"Gravar", "SEQ RECORD"}, {"Voltar", "CHOP: VOLTAR A TRIM"}}}};
    static const PageHelp sequences[language_count] {
        {{{"Launch", "A SCENE'S PAD"}, {"Capture", "SHIFT + B2"}, {"Clips", "B1"}, {"Song", "SHIFT + PAD 12"}}},
        {{{"Lancer", "LE PAD D'UNE SCÈNE"}, {"Capturer", "SHIFT + B2"}, {"Clips", "B1"}, {"Morceau", "SHIFT + PAD 12"}}},
        {{{"Starten", "DAS PAD EINER SZENE"}, {"Festhalten", "SHIFT + B2"}, {"Clips", "B1"}, {"Song", "SHIFT + PAD 12"}}},
        {{{"Lancia", "IL PAD DI UNA SCENA"}, {"Cattura", "SHIFT + B2"}, {"Clip", "B1"}, {"Brano", "SHIFT + PAD 12"}}},
        {{{"Lanzar", "EL PAD DE UNA ESCENA"}, {"Capturar", "SHIFT + B2"}, {"Clips", "B1"}, {"Canción", "SHIFT + PAD 12"}}},
        {{{"Uruchom", "PAD SCENY"}, {"Przechwyć", "SHIFT + B2"}, {"Klipy", "B1"}, {"Utwór", "SHIFT + PAD 12"}}},
        {{{"启动", "场景的打击垫"}, {"捕捉", "SHIFT + B2"}, {"片段", "B1"}, {"歌曲", "SHIFT + PAD 12"}}},
        {{{"鳴らす", "シーンのパッド"}, {"キャプチャー", "SHIFT + B2"}, {"クリップ", "B1"}, {"ソング", "SHIFT + PAD 12"}}},
        {{{"실행", "씬의 패드"}, {"캡처", "SHIFT + B2"}, {"클립", "B1"}, {"곡", "SHIFT + PAD 12"}}},
        {{{"Starten", "DE PAD VAN EEN SCENE"}, {"Capture", "SHIFT + B2"}, {"Clips", "B1"}, {"Song", "SHIFT + PAD 12"}}},
        {{{"Запуск", "ПЭД СЦЕНЫ"}, {"Capture", "SHIFT + B2"}, {"Клипы", "B1"}, {"Song", "SHIFT + ПЭД 12"}}},
        {{{"Запуск", "ПЕД СЦЕНИ"}, {"Capture", "SHIFT + B2"}, {"Кліпи", "B1"}, {"Трек", "SHIFT + PAD 12"}}},
        {{{"Lançar", "O PAD DE UMA CENA"}, {"Capturar", "SHIFT + B2"}, {"Clips", "B1"}, {"Song", "SHIFT + PAD 12"}}}};
    static const PageHelp pattern[language_count] {
        {{{"Record", "SEQ RECORD, PLAY"}, {"Length", "SEQ + K1: BARS"}, {"Erase", "ERASE + THE PAD"}, {"Undo", "SHIFT + -"}}},
        {{{"Enregistrer", "SEQ RECORD, PLAY"}, {"Longueur", "SEQ + K1 : MESURES"}, {"Effacer", "ERASE + LE PAD"}, {"Annuler", "SHIFT + -"}}},
        {{{"Aufnehmen", "SEQ RECORD, PLAY"}, {"Länge", "SEQ + K1: TAKTE"}, {"Löschen", "ERASE + DAS PAD"}, {"Rückgängig", "SHIFT + -"}}},
        {{{"Registra", "SEQ RECORD, PLAY"}, {"Lunghezza", "SEQ + K1: BATTUTE"}, {"Cancella", "ERASE + IL PAD"}, {"Annulla", "SHIFT + -"}}},
        {{{"Grabar", "SEQ RECORD, PLAY"}, {"Longitud", "SEQ + K1: COMPASES"}, {"Borrar", "ERASE + EL PAD"}, {"Deshacer", "SHIFT + -"}}},
        {{{"Nagraj", "SEQ RECORD, PLAY"}, {"Długość", "SEQ + K1: TAKTY"}, {"Usuń", "ERASE + PAD"}, {"Cofnij", "SHIFT + -"}}},
        {{{"录制", "SEQ RECORD, PLAY"}, {"长度", "SEQ + K1：小节"}, {"删除", "ERASE + 打击垫"}, {"撤销", "SHIFT + -"}}},
        {{{"録音する", "SEQ RECORD, PLAY"}, {"長さ", "SEQ + K1：小節"}, {"消す", "ERASE + パッド"}, {"取り消し", "SHIFT + -"}}},
        {{{"녹음", "SEQ RECORD, PLAY"}, {"길이", "SEQ + K1: 마디"}, {"지우기", "ERASE + 패드"}, {"실행 취소", "SHIFT + -"}}},
        {{{"Opnemen", "SEQ RECORD, PLAY"}, {"Lengte", "SEQ + K1: MATEN"}, {"Wissen", "ERASE + DE PAD"}, {"Ongedaan", "SHIFT + -"}}},
        {{{"Запись", "SEQ RECORD, PLAY"}, {"Длина", "SEQ + K1: ТАКТЫ"}, {"Стереть", "ERASE + ПЭД"}, {"Отмена", "SHIFT + -"}}},
        {{{"Запис", "SEQ RECORD, PLAY"}, {"Довжина", "SEQ + K1: ТАКТИ"}, {"Стерти", "ERASE + ПЕД"}, {"Скасувати", "SHIFT + -"}}},
        {{{"Gravar", "SEQ RECORD, PLAY"}, {"Duração", "SEQ + K1: COMPASSOS"}, {"Apagar", "ERASE + O PAD"}, {"Anular", "SHIFT + -"}}}};
    static const PageHelp mixer[language_count] {
        {{{"Tracks", "A PAD: ITS TRACK"}, {"Volume", "THE FADER"}, {"Effects", "PAD BANK, PAD 9"}, {"Mute", "MUTE, THEN A PAD"}}},
        {{{"Pistes", "UN PAD : SA PISTE"}, {"Volume", "LE FADER"}, {"Effets", "PAD BANK, PAD 9"}, {"Muet", "MUTE, PUIS UN PAD"}}},
        {{{"Spuren", "EIN PAD: SEINE SPUR"}, {"Lautstärke", "DER FADER"}, {"Effekte", "PAD BANK, PAD 9"}, {"Stumm", "MUTE, DANN EIN PAD"}}},
        {{{"Tracce", "UN PAD: LA TRACCIA"}, {"Volume", "IL FADER"}, {"Effetti", "PAD BANK, PAD 9"}, {"Muto", "MUTE, POI UN PAD"}}},
        {{{"Pistas", "UN PAD: SU PISTA"}, {"Volumen", "EL FADER"}, {"Efectos", "PAD BANK, PAD 9"}, {"Silenciar", "MUTE, LUEGO UN PAD"}}},
        {{{"Ścieżki", "PAD: JEGO ŚCIEŻKA"}, {"Głośność", "FADER"}, {"Efekty", "PAD BANK, PAD 9"}, {"Wycisz", "MUTE, POTEM PAD"}}},
        {{{"音轨", "敲垫选音轨"}, {"音量", "推杆"}, {"效果", "PAD BANK, PAD 9"}, {"静音", "MUTE，再敲垫"}}},
        {{{"トラック", "パッドで選ぶ"}, {"音量", "フェーダー"}, {"エフェクト", "PAD BANK, PAD 9"}, {"ミュート", "MUTE、次にパッド"}}},
        {{{"트랙", "패드로 골라요"}, {"볼륨", "페이더"}, {"이펙트", "PAD BANK, PAD 9"}, {"뮤트", "MUTE, 그다음 패드"}}},
        {{{"Tracks", "EEN PAD: ZIJN TRACK"}, {"Volume", "DE FADER"}, {"Effecten", "PAD BANK, PAD 9"}, {"Mute", "MUTE, DAN EEN PAD"}}},
        {{{"Дорожки", "ПЭД: ЕГО ДОРОЖКА"}, {"Громкость", "ФЕЙДЕР"}, {"Эффекты", "PAD BANK, ПЭД 9"}, {"Mute", "MUTE, ПОТОМ ПЭД"}}},
        {{{"Доріжки", "ПЕД: ЙОГО ДОРІЖКА"}, {"Гучність", "ФЕЙДЕР"}, {"Ефекти", "PAD BANK, PAD 9"}, {"Mute", "MUTE, ПОТІМ ПЕД"}}},
        {{{"Pistas", "UM PAD: A SUA PISTA"}, {"Volume", "O FADER"}, {"Efeitos", "PAD BANK, PAD 9"}, {"Mute", "MUTE, DEPOIS UM PAD"}}}};
    static const PageHelp song[language_count] {
        {{{"Jams", "SHIFT + B1"}, {"Take", "B3: INTO THE SONG"}, {"Play", "BAR 1, THEN PLAY"}, {"Export", "B1: A WAV FILE"}}},
        {{{"Jams", "SHIFT + B1"}, {"Prendre", "B3 : DANS LE MORCEAU"}, {"Écouter", "MESURE 1, PLAY"}, {"Exporter", "B1 : UN FICHIER WAV"}}},
        {{{"Jams", "SHIFT + B1"}, {"Übernehmen", "B3: IN DEN SONG"}, {"Abspielen", "TAKT 1, DANN PLAY"}, {"Export", "B1: EINE WAV-DATEI"}}},
        {{{"Jam", "SHIFT + B1"}, {"Prendi", "B3: NEL BRANO"}, {"Ascolta", "BATTUTA 1, PLAY"}, {"Esporta", "B1: UN FILE WAV"}}},
        {{{"Jams", "SHIFT + B1"}, {"Añadir", "B3: A LA CANCIÓN"}, {"Escuchar", "COMPÁS 1, PLAY"}, {"Exportar", "B1: UN ARCHIVO WAV"}}},
        {{{"Jamy", "SHIFT + B1"}, {"Dodaj", "B3: DO UTWORU"}, {"Odtwórz", "TAKT 1, PLAY"}, {"Eksport", "B1: PLIK WAV"}}},
        {{{"Jam", "SHIFT + B1"}, {"加入", "B3：加入歌曲"}, {"播放", "第 1 小节，PLAY"}, {"导出", "B1：WAV 文件"}}},
        {{{"ジャム", "SHIFT + B1"}, {"取り込む", "B3：ソングへ"}, {"聴く", "1 小節目、PLAY"}, {"書き出し", "B1：WAV ファイル"}}},
        {{{"잼", "SHIFT + B1"}, {"가져오기", "B3: 곡에 추가"}, {"재생", "1마디, PLAY"}, {"내보내기", "B1: WAV 파일"}}},
        {{{"Jams", "SHIFT + B1"}, {"Take", "B3: IN HET NUMMER"}, {"Afspelen", "MAAT 1, DAN PLAY"}, {"Export", "B1: EEN WAV-BESTAND"}}},
        {{{"Джемы", "SHIFT + B1"}, {"Take", "B3: В ТРЕК"}, {"Играть", "ТАКТ 1, PLAY"}, {"Экспорт", "B1: ФАЙЛ WAV"}}},
        {{{"Джеми", "SHIFT + B1"}, {"Take", "B3: У ТРЕК"}, {"Грати", "ТАКТ 1, PLAY"}, {"Експорт", "B1: ФАЙЛ WAV"}}},
        {{{"Jams", "SHIFT + B1"}, {"Take", "B3: PARA A SONG"}, {"Tocar", "COMPASSO 1, PLAY"}, {"Exportar", "B1: UM FICHEIRO WAV"}}}};
    static const PageHelp project[language_count] {
        {{{"Save", "B1: SAVE AS"}, {"Open", "TURN, THEN PUSH"}, {"Lessons", "MENU, GO, PAD 16"}, {"Web page", "perfectos.local"}}},
        {{{"Enregistrer", "B1 : SAVE AS"}, {"Ouvrir", "TOURNE, POUSSE"}, {"Cours", "MENU, GO, PAD 16"}, {"Page web", "perfectos.local"}}},
        {{{"Speichern", "B1: SAVE AS"}, {"Öffnen", "DREHEN, DRÜCKEN"}, {"Lektionen", "MENU, GO, PAD 16"}, {"Webseite", "perfectos.local"}}},
        {{{"Salva", "B1: SAVE AS"}, {"Apri", "GIRA, POI PREMI"}, {"Lezioni", "MENU, GO, PAD 16"}, {"Pagina web", "perfectos.local"}}},
        {{{"Guardar", "B1: SAVE AS"}, {"Abrir", "GIRA Y PULSA"}, {"Lecciones", "MENU, GO, PAD 16"}, {"Página web", "perfectos.local"}}},
        {{{"Zapisz", "B1: SAVE AS"}, {"Otwórz", "OBRÓĆ, WCIŚNIJ"}, {"Lekcje", "MENU, GO, PAD 16"}, {"Strona WWW", "perfectos.local"}}},
        {{{"保存", "B1：SAVE AS"}, {"打开", "转动，再按下"}, {"课程", "MENU, GO, PAD 16"}, {"网页", "perfectos.local"}}},
        {{{"保存", "B1：SAVE AS"}, {"開く", "回して押す"}, {"レッスン", "MENU, GO, PAD 16"}, {"ウェブページ", "perfectos.local"}}},
        {{{"저장", "B1: SAVE AS"}, {"열기", "돌리고 눌러요"}, {"레슨", "MENU, GO, PAD 16"}, {"웹 페이지", "perfectos.local"}}},
        {{{"Opslaan", "B1: SAVE AS"}, {"Openen", "DRAAI, DAN DRUK"}, {"Lessen", "MENU, GO, PAD 16"}, {"Webpagina", "perfectos.local"}}},
        {{{"Сохранить", "B1: SAVE AS"}, {"Открыть", "ВРАЩАЙТЕ, НАЖМИТЕ"}, {"Уроки", "MENU, GO, ПЭД 16"}, {"Веб-страница", "perfectos.local"}}},
        {{{"Зберегти", "B1: SAVE AS"}, {"Відкрити", "КРУТІТЬ, НАТИСНІТЬ"}, {"Уроки", "MENU, GO, PAD 16"}, {"Вебсторінка", "perfectos.local"}}},
        {{{"Guardar", "B1: SAVE AS"}, {"Abrir", "RODA, DEPOIS PRIME"}, {"Lições", "MENU, GO, PAD 16"}, {"Página web", "perfectos.local"}}}};
    static const PageHelp settings[language_count] {
        {{{"Pages", "TURN, THEN PUSH"}, {"Change", "K1, OR - / +"}, {"Back", "B1"}, {"Basic, Full", "FULL: EVERY PAGE"}}},
        {{{"Pages", "TOURNE, POUSSE"}, {"Régler", "K1, OU - / +"}, {"Retour", "B1"}, {"Basic, Full", "FULL : TOUT VOIR"}}},
        {{{"Seiten", "DREHEN, DRÜCKEN"}, {"Ändern", "K1 ODER - / +"}, {"Zurück", "B1"}, {"Basic, Full", "FULL: ALLE SEITEN"}}},
        {{{"Pagine", "GIRA, POI PREMI"}, {"Cambia", "K1, O - / +"}, {"Indietro", "B1"}, {"Basic, Full", "FULL: TUTTE LE PAGINE"}}},
        {{{"Páginas", "GIRA Y PULSA"}, {"Cambiar", "K1, O - / +"}, {"Volver", "B1"}, {"Basic, Full", "FULL: TODO"}}},
        {{{"Strony", "OBRÓĆ, WCIŚNIJ"}, {"Zmień", "K1 ALBO - / +"}, {"Wróć", "B1"}, {"Basic, Full", "FULL: WSZYSTKO"}}},
        {{{"页面", "转动，再按下"}, {"更改", "K1 或 - / +"}, {"返回", "B1"}, {"Basic, Full", "FULL：全部页面"}}},
        {{{"ページ", "回して押す"}, {"変える", "K1 か - / +"}, {"戻る", "B1"}, {"Basic, Full", "FULL：全ページ"}}},
        {{{"페이지", "돌리고 눌러요"}, {"바꾸기", "K1 또는 - / +"}, {"뒤로", "B1"}, {"Basic, Full", "FULL: 모든 페이지"}}},
        {{{"Pagina's", "DRAAI, DAN DRUK"}, {"Wijzigen", "K1, OF - / +"}, {"Terug", "B1"}, {"Basic, Full", "FULL: ALLE PAGINA'S"}}},
        {{{"Страницы", "ВРАЩАЙТЕ, НАЖМИТЕ"}, {"Изменить", "K1 ИЛИ - / +"}, {"Назад", "B1"}, {"Basic, Full", "FULL: ВСЕ СТРАНИЦЫ"}}},
        {{{"Сторінки", "КРУТІТЬ, НАТИСНІТЬ"}, {"Змінити", "K1 АБО - / +"}, {"Назад", "B1"}, {"Basic, Full", "FULL: УСІ СТОРІНКИ"}}},
        {{{"Páginas", "RODA, DEPOIS PRIME"}, {"Alterar", "K1 OU - / +"}, {"Voltar", "B1"}, {"Basic, Full", "FULL: TODAS AS PÁGINAS"}}}};
    static const PageHelp anywhere[language_count] {
        {{{"Menu", "HOLD THE ENCODER"}, {"Go", "MENU, B3: PAGES"}, {"Lessons", "MENU, GO, PAD 16"}, {"Undo", "SHIFT + -"}}},
        {{{"Menu", "MAINTIENS L'ENCODEUR"}, {"Aller", "MENU, B3 : PAGES"}, {"Cours", "MENU, GO, PAD 16"}, {"Annuler", "SHIFT + -"}}},
        {{{"Menü", "DREHREGLER HALTEN"}, {"Gehen", "MENU, B3: SEITEN"}, {"Lektionen", "MENU, GO, PAD 16"}, {"Rückgängig", "SHIFT + -"}}},
        {{{"Menu", "TIENI LA MANOPOLA"}, {"Vai", "MENU, B3: PAGINE"}, {"Lezioni", "MENU, GO, PAD 16"}, {"Annulla", "SHIFT + -"}}},
        {{{"Menú", "MANTÉN LA RUEDA"}, {"Ir", "MENU, B3: PÁGINAS"}, {"Lecciones", "MENU, GO, PAD 16"}, {"Deshacer", "SHIFT + -"}}},
        {{{"Menu", "PRZYTRZYMAJ ENKODER"}, {"Przejdź", "MENU, B3: STRONY"}, {"Lekcje", "MENU, GO, PAD 16"}, {"Cofnij", "SHIFT + -"}}},
        {{{"菜单", "按住转轮"}, {"前往", "MENU, B3：页面"}, {"课程", "MENU, GO, PAD 16"}, {"撤销", "SHIFT + -"}}},
        {{{"メニュー", "エンコーダー長押し"}, {"移動", "MENU, B3：ページ"}, {"レッスン", "MENU, GO, PAD 16"}, {"取り消し", "SHIFT + -"}}},
        {{{"메뉴", "엔코더를 길게 눌러요"}, {"이동", "MENU, B3: 페이지"}, {"레슨", "MENU, GO, PAD 16"}, {"실행 취소", "SHIFT + -"}}},
        {{{"Menu", "HOUD DE ENCODER IN"}, {"Go", "MENU, B3: PAGINA'S"}, {"Lessen", "MENU, GO, PAD 16"}, {"Ongedaan", "SHIFT + -"}}},
        {{{"Menu", "ДЕРЖИТЕ ЭНКОДЕР"}, {"Go", "MENU, B3: СТРАНИЦЫ"}, {"Уроки", "MENU, GO, ПЭД 16"}, {"Отмена", "SHIFT + -"}}},
        {{{"Menu", "ТРИМАЙТЕ ЕНКОДЕР"}, {"Перейти", "MENU, B3: СТОРІНКИ"}, {"Уроки", "MENU, GO, PAD 16"}, {"Скасувати", "SHIFT + -"}}},
        {{{"Menu", "MANTÉM O CODIFICADOR"}, {"Ir para", "MENU, B3: PÁGINAS"}, {"Lições", "MENU, GO, PAD 16"}, {"Anular", "SHIFT + -"}}}};
    const unsigned l = language % language_count;
    switch (page) {
    case PageId::Stage: return stage[l];
    case PageId::Samples: case PageId::Sounds: case PageId::Plugins: return browser[l];
    case PageId::Record: return record[l];
    case PageId::Chop: return chop[l];
    case PageId::Scenes: return sequences[l];
    case PageId::Patterns: case PageId::Roll: case PageId::StepEdit: case PageId::Motion: return pattern[l];
    case PageId::Mixer: case PageId::Rack: case PageId::Bus: case PageId::Master: case PageId::PadFx: return mixer[l];
    case PageId::Song: return song[l];
    case PageId::Project: return project[l];
    case PageId::SettingsPage: return settings[l];
    default: return anywhere[l];
    }
}

} // namespace melodee
