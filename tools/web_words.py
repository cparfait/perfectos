# SPDX-License-Identifier: AGPL-3.0-only
"""The web page's own words in German, Italian and Spanish (tools/web_bundle.py): the device and files pages are
written in French; their English pages come from web_bundle.ENGLISH_WORDS, and these from the English ones. The
manual stays French and English: these languages' Manual and Quickstart tabs lead to the English one.
Messages the page's script shows are in static/app.js (TR)."""

TABS = {
    "en": ("Device", "Files", "First steps", "Quickstart", "Manual"),
    "de": ("Gerät", "Dateien", "Erste Schritte", "Schnellstart", "Handbuch"),
    "it": ("Dispositivo", "File", "Primi passi", "Avvio rapido", "Manuale"),
    "es": ("Dispositivo", "Archivos", "Primeros pasos", "Inicio rápido", "Manual"),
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
}
assert all(len(words) == len(_EN) for words in _WORDS.values())


def from_english(page, language):
    """An English page (web_bundle.to_english) in `language`."""
    for en, word in zip(_EN, _WORDS[language]):
        page = page.replace(en, word)
    return page
