# SPDX-License-Identifier: AGPL-3.0-only
"""The web page's own words in German, Italian, Spanish, Polish, Simplified Chinese, Japanese, Korean, Dutch, Russian, Ukrainian and Portuguese
(tools/web_bundle.py): the device and files pages are written in French; their English pages come from
web_bundle.ENGLISH_WORDS, and these from the English ones. Their manuals are docs/<language>. Messages the page's script shows are in static/app.js (TR)."""

TABS = {
    "en": ("Device", "Files", "Get more", "First steps", "Quickstart", "Manual"),
    "de": ("Gerät", "Dateien", "Mehr Plug-ins", "Erste Schritte", "Schnellstart", "Handbuch"),
    "it": ("Dispositivo", "File", "Altri plug-in", "Primi passi", "Avvio rapido", "Manuale"),
    "es": ("Dispositivo", "Archivos", "Más plug-ins", "Primeros pasos", "Inicio rápido", "Manual"),
    "pl": ("Urządzenie", "Pliki", "Więcej wtyczek", "Pierwsze kroki", "Szybki start", "Instrukcja"),
    "zh": ("设备", "文件", "更多插件", "入门", "快速入门", "手册"),
    "ja": ("デバイス", "ファイル", "プラグイン追加", "はじめに", "クイックスタート", "マニュアル"),
    "ko": ("기기", "파일", "플러그인 추가", "첫걸음", "빠른 시작", "설명서"),
    "nl": ("Apparaat", "Bestanden", "Meer plug-ins", "Eerste stappen", "Snelstart", "Handleiding"),
    "ru": ("Устройство", "Файлы", "Ещё плагины", "Первые шаги", "Быстрый старт", "Руководство"),
    "uk": ("Пристрій", "Файли", "Ще плагіни", "Перші кроки", "Швидкий старт", "Посібник"),
    "pt": ("Dispositivo", "Ficheiros", "Mais plug-ins", "Primeiros passos", "Início rápido", "Manual"),
}

_EN = ["SD card", "MPC screen", ">live<", "The MPC's screen, live", ">Update<", "Release .zip", "Drop here or choose",
       ">Send<", "Install on MPC", ">Save<", ">Check<", ">Copy<", ">Restart<", ">Install<", ">Installed<",
       "First steps", "Learn step by step",
       "<li>The machine</li><li>Play and record</li><li>Sample, chop and stems</li><li>Mix and make a song</li>",
       "Quickstart", "From the zip to a saved beat", ">Manual<", "chapters", "Read-only",
       "        Folder\n", "        Upload\n", "Drop to upload here", "        Kit folder\n",
       "A whole folder, its subfolders too (an MPC kit)"]

_WORDS = {
    "de": ["SD-Karte", "MPC-Bildschirm", ">live<", "Der Bildschirm des MPC, live", ">Aktualisierung<", "Release-.zip",
           "Hier ablegen oder auswählen", ">Senden<", "Auf dem MPC installieren", ">Sichern<", ">Prüfen<", ">Kopieren<",
           ">Neustart<", ">Installieren<", ">Installiert<", "Erste Schritte", "Schritt für Schritt lernen",
           "<li>Die Maschine</li><li>Spielen und aufnehmen</li><li>Samplen, Chop und Stems</li><li>Mischen und einen Song machen</li>",
           "Schnellstart", "Vom Zip zum ersten Beat", ">Handbuch<", "Kapitel", "Schreibgeschützt",
           "        Ordner\n", "        Hochladen\n", "Zum Hochladen hier ablegen", "        Kit-Ordner\n",
           "Ein ganzer Ordner mit Unterordnern (ein MPC-Kit)"],
    "it": ["Scheda SD", "Schermo dell'MPC", ">dal vivo<", "Lo schermo dell'MPC, dal vivo", ">Aggiornamento<", ".zip di versione",
           "Trascina qui o scegli", ">Invia<", "Installa sull'MPC", ">Salva<", ">Verifica<", ">Copia<",
           ">Riavvio<", ">Installa<", ">Installati<", "Primi passi", "Impara passo dopo passo",
           "<li>La macchina</li><li>Suonare e registrare</li><li>Campionare, chop e stems</li><li>Mixare e fare un brano</li>",
           "Avvio rapido", "Dallo zip al primo beat", ">Manuale<", "capitoli", "Sola lettura",
           "        Cartella\n", "        Carica\n", "Trascina qui per caricare", "        Cartella kit\n",
           "Una cartella intera, con le sottocartelle (un kit MPC)"],
    "es": ["Tarjeta SD", "Pantalla del MPC", ">en directo<", "La pantalla del MPC, en directo", ">Actualización<", ".zip de versión",
           "Suelta aquí o elige", ">Enviar<", "Instalar en el MPC", ">Guardar<", ">Comprobar<", ">Copiar<",
           ">Reinicio<", ">Instalar<", ">Instalados<", "Primeros pasos", "Aprende paso a paso",
           "<li>La máquina</li><li>Tocar y grabar</li><li>Samplear, chop y stems</li><li>Mezclar y hacer un tema</li>",
           "Inicio rápido", "Del zip a tu primer beat", ">Manual<", "capítulos", "Solo lectura",
           "        Carpeta\n", "        Subir\n", "Suelta aquí para subir", "        Carpeta de kit\n",
           "Una carpeta entera, con sus subcarpetas (un kit MPC)"],
    "pl": ["Karta SD", "Ekran MPC", ">na żywo<", "Ekran MPC na żywo", ">Aktualizacja<", ".zip z wersją",
           "Upuść tutaj lub wybierz", ">Wyślij<", "Zainstaluj na MPC", ">Zapis<", ">Sprawdzanie<", ">Kopiowanie<",
           ">Restart<", ">Zainstaluj<", ">Zainstalowane<", "Pierwsze kroki", "Ucz się krok po kroku",
           "<li>Urządzenie</li><li>Granie i nagrywanie</li><li>Samplowanie, chopy i stemy</li><li>Miksowanie i tworzenie utworu</li>",
           "Szybki start", "Od pliku zip do pierwszego beatu", ">Instrukcja<", "rozdziałów", "Tylko do odczytu",
           "        Folder\n", "        Wyślij\n", "Upuść tutaj, aby wysłać", "        Folder kitu\n",
           "Cały folder wraz z podfolderami (kit MPC)"],
    "zh": ["SD 卡", "MPC 屏幕", ">实时<", "MPC 实时屏幕", ">更新<", "版本 .zip",
           "拖放到此处或选择文件", ">发送<", "在 MPC 上安装", ">保存<", ">检查<", ">复制<",
           ">重启<", ">安装<", ">已安装<", "入门", "一步一步学习",
           "<li>认识机器</li><li>演奏和录音</li><li>采样、切片和分轨</li><li>混音并完成歌曲</li>",
           "快速入门", "从 zip 到你的第一个 beat", ">手册<", "章", "只读",
           "        文件夹\n", "        上传\n", "拖放到此处上传", "        鼓组文件夹\n",
           "整个文件夹，包括子文件夹（MPC 鼓组）"],
    "ja": ["SDカード", "MPCの画面", ">ライブ<", "MPCの画面（ライブ）", ">アップデート<", "リリース .zip",
           "ここにドロップするか選択", ">送信<", "MPCでインストール", ">保存<", ">確認<", ">コピー<",
           ">再起動<", ">インストール<", ">インストール済み<", "はじめに", "一歩ずつ学ぶ",
           "<li>本体について</li><li>演奏と録音</li><li>サンプリング、チョップ、ステム</li><li>ミックスして曲を仕上げる</li>",
           "クイックスタート", "zipから最初のビートまで", ">マニュアル<", "章", "読み取り専用",
           "        フォルダ\n", "        アップロード\n", "ここにドロップしてアップロード", "        キットフォルダ\n",
           "サブフォルダを含むフォルダ全体（MPCのキット）"],
    "ko": ["SD 카드", "MPC 화면", ">실시간<", "MPC 실시간 화면", ">업데이트<", "릴리스 .zip",
           "여기에 놓거나 선택하세요", ">보내기<", "MPC에서 설치", ">저장<", ">확인<", ">복사<",
           ">다시 시작<", ">설치<", ">설치됨<", "첫걸음", "차근차근 배우기",
           "<li>기기 소개</li><li>연주와 녹음</li><li>샘플링, 찹, 스템</li><li>믹스하고 곡 만들기</li>",
           "빠른 시작", "zip에서 첫 비트까지", ">설명서<", "개 챕터", "읽기 전용",
           "        폴더\n", "        업로드\n", "여기에 놓아 업로드", "        킷 폴더\n",
           "하위 폴더를 포함한 폴더 전체 (MPC 킷)"],
    "nl": ["SD-kaart", "MPC-scherm", ">live<", "Het scherm van de MPC, live", ">Update<", "Release-.zip",
           "Sleep hierheen of kies", ">Verzenden<", "Op de MPC installeren", ">Opslaan<", ">Controleren<", ">Kopiëren<",
           ">Herstarten<", ">Installeren<", ">Geïnstalleerd<", "Eerste stappen", "Leer stap voor stap",
           "<li>Het apparaat</li><li>Spelen en opnemen</li><li>Samplen, chops en stems</li><li>Mixen en een nummer maken</li>",
           "Snelstart", "Van de zip naar je eerste beat", ">Handleiding<", "hoofdstukken", "Alleen-lezen",
           "        Map\n", "        Uploaden\n", "Sleep hierheen om te uploaden", "        Kitmap\n",
           "Een hele map, ook met submappen (een MPC-kit)"],
    "ru": ["SD-карта", "Экран MPC", ">в реальном времени<", "Экран MPC в реальном времени", ">Обновление<", ".zip с версией",
           "Перетащите сюда или выберите", ">Отправка<", "Установить на MPC", ">Сохранение<", ">Проверка<", ">Копирование<",
           ">Перезапуск<", ">Установка<", ">Установлено<", "Первые шаги", "Учитесь шаг за шагом",
           "<li>Устройство</li><li>Игра и запись</li><li>Сэмплы, чопы и стемы</li><li>Сведение и создание трека</li>",
           "Быстрый старт", "От zip-файла до первого бита", ">Руководство<", "глав", "Только чтение",
           "        Папка\n", "        Загрузить\n", "Перетащите сюда, чтобы загрузить", "        Папка кита\n",
           "Вся папка вместе с вложенными (кит MPC)"],
    "uk": ["SD-карта", "Екран MPC", ">наживо<", "Екран MPC наживо", ">Оновлення<", ".zip із версією",
           "Перетягніть сюди або виберіть", ">Надсилання<", "Встановити на MPC", ">Збереження<", ">Перевірка<", ">Копіювання<",
           ">Перезапуск<", ">Встановлення<", ">Встановлено<", "Перші кроки", "Навчайтеся крок за кроком",
           "<li>Пристрій</li><li>Гра й запис</li><li>Семпли, чопи та стеми</li><li>Зведення і створення треку</li>",
           "Швидкий старт", "Від zip-файлу до першого біта", ">Посібник<", "розділів", "Лише читання",
           "        Папка\n", "        Завантажити\n", "Перетягніть сюди, щоб завантажити", "        Папка кіта\n",
           "Уся папка разом із вкладеними (кіт MPC)"],
    "pt": ["Cartão SD", "Ecrã da MPC", ">em direto<", "O ecrã da MPC, em direto", ">Atualização<", ".zip da versão",
           "Larga aqui ou escolhe", ">Enviar<", "Instalar na MPC", ">Guardar<", ">Verificar<", ">Copiar<",
           ">Reiniciar<", ">Instalar<", ">Instalados<", "Primeiros passos", "Aprende passo a passo",
           "<li>A máquina</li><li>Tocar e gravar</li><li>Samplar, chops e stems</li><li>Misturar e fazer uma música</li>",
           "Início rápido", "Do zip ao teu primeiro beat", ">Manual<", "capítulos", "Só de leitura",
           "        Pasta\n", "        Carregar\n", "Larga aqui para carregar", "        Pasta do kit\n",
           "Uma pasta inteira, com as subpastas (um kit MPC)"],
}
assert all(len(words) == len(_EN) for words in _WORDS.values())


def from_english(page, language):
    """An English page (web_bundle.to_english) in `language`."""
    for en, word in zip(_EN, _WORDS[language]):
        page = page.replace(en, word)
    return page


# The manual's frame (web_bundle.L_EN's keys) and its search, for docs/<language>/.
_FRAME = ("quickstart", "quickstart_title", "manual", "guide_title", "chapter", "chapters", "previous", "next", "on_this_page", "files")
_MANUAL = {
    "de": ("Schnellstart", "Vom Zip zum ersten Beat", "Handbuch", "Perfect&#39;OS Handbuch", "Kapitel", "Kapitel", "Zurück", "Weiter", "Auf dieser Seite", "Dateien"),
    "it": ("Avvio rapido", "Dallo zip al primo beat", "Manuale", "Manuale di Perfect&#39;OS", "Capitolo", "Capitoli", "Precedente", "Successivo", "In questa pagina", "File"),
    "es": ("Inicio rápido", "Del zip a tu primer beat", "Manual", "Manual de Perfect&#39;OS", "Capítulo", "Capítulos", "Anterior", "Siguiente", "En esta página", "Archivos"),
    "pl": ("Szybki start", "Od pliku zip do pierwszego beatu", "Podręcznik", "Podręcznik Perfect&#39;OS", "Rozdział", "Rozdziały", "Poprzedni", "Następny", "Na tej stronie", "Pliki"),
    "zh": ("快速入门", "从 zip 到第一个节奏", "手册", "Perfect&#39;OS 使用手册", "章节", "章节", "上一章", "下一章", "本页内容", "文件"),
    "ja": ("クイックスタート", "zip から最初のビートまで", "マニュアル", "Perfect&#39;OS マニュアル", "章", "目次", "前へ", "次へ", "このページの内容", "ファイル"),
    "ko": ("빠른 시작", "zip에서 첫 비트까지", "설명서", "Perfect&#39;OS 설명서", "챕터", "챕터", "이전", "다음", "이 페이지 내용", "파일"),
    "nl": ("Snelstart", "Van de zip naar je eerste beat", "Handleiding", "Handleiding van Perfect&#39;OS", "Hoofdstuk", "Hoofdstukken", "Vorige", "Volgende", "Op deze pagina", "Bestanden"),
    "ru": ("Быстрый старт", "От zip-файла до первого бита", "Руководство", "Руководство Perfect&#39;OS", "Глава", "Главы", "Назад", "Далее", "На этой странице", "Файлы"),
    "uk": ("Швидкий старт", "Від zip-файлу до першого біта", "Посібник", "Посібник Perfect&#39;OS", "Розділ", "Розділи", "Назад", "Далі", "На цій сторінці", "Файли"),
    "pt": ("Início rápido", "Do zip ao teu primeiro beat", "Manual", "Manual do Perfect&#39;OS", "Capítulo", "Capítulos", "Anterior", "Seguinte", "Nesta página", "Ficheiros"),
}
MANUAL = {language: dict(zip(_FRAME, words)) for language, words in _MANUAL.items()}
SEARCH = {  # the field, the page's title, its heading; then the sheet's title (docs/<language>/cheat-sheet.md)
    "de": ("Im Handbuch suchen", "Suche", "Im Handbuch suchen"), "it": ("Cerca nel manuale", "Ricerca", "Cerca nel manuale"),
    "es": ("Buscar en el manual", "Búsqueda", "Buscar en el manual"), "pl": ("Szukaj w podręczniku", "Szukaj", "Szukaj w podręczniku"),
    "zh": ("搜索手册", "搜索", "搜索手册"), "ja": ("マニュアルを検索", "検索", "マニュアルを検索"), "ko": ("설명서 검색", "검색", "설명서 검색"),
    "nl": ("Zoeken in de handleiding", "Zoeken", "Zoeken in de handleiding"), "ru": ("Поиск по руководству", "Поиск", "Поиск по руководству"),
    "uk": ("Пошук у посібнику", "Пошук", "Пошук у посібнику"), "pt": ("Pesquisar no manual", "Pesquisa", "Pesquisar no manual"),
}
SHEET = {"de": "Spickzettel", "it": "Foglio riassuntivo", "es": "Hoja de referencia", "pl": "Ściągawka", "zh": "速查表", "ja": "早見表", "ko": "요약표",
         "nl": "Spiekbriefje", "ru": "Памятка", "uk": "Пам’ятка", "pt": "Folha de consulta"}
