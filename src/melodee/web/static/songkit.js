// SPDX-License-Identifier: AGPL-3.0-only
// Perfect'OS: Song to Kit (songkit.html). The song goes to the card's PerfectOS/Samples/Imports (POST /upload), then
// POST /songkit/start starts the job on the MPC (shell/song_kit.h); GET /songkit/status says how far it is. At the end: the 16 pads
// to hear here, the stems, the kit's sounds as a zip (GET /songkit/zip), and the bank to load on the MPC.
"use strict";

const SK_WORDS = {
  en: {"Séparer sur": "Separate on", "ce PC (rapide)": "this PC (fast)", "la MPC (plus lent, sans le PC)": "the MPC (slower, without the PC)", "Chargement du modèle de séparation (78 Mo, une seule fois)…": "Loading the separation model (78 MB, once only)…", "Pas de modèle de séparation sur la carte": "No separation model on the card", "Préparation de la séparation…": "Getting the separation ready…", "Séparation sur ce PC": "Separating on this PC", "Envoi des stems au MPC": "Sending the stems to the MPC", "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Choose a song (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min at most): this PC separates it into 4 stems and sends them to the MPC, which cuts the drum hits into a 16-pad kit and saves it as a bank.", "Conversion du morceau en WAV…": "Converting the song to WAV…", "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "This browser cannot read this file: convert it to MP3 or WAV.", "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "the MPC does not answer (joined by USB, Perfect'OS on?)", "Morceau → Kit": "Song → Kit", "Un morceau en stems et en kit de batterie": "A song made into stems and a drum kit",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.":
      "Send an MP3 (or WAV, FLAC, Ogg, AIFF, M4A, 10 min at most): the MPC separates it into 4 stems, cuts its drum hits into a 16-pad kit and saves it as a bank.",
    "Nouveau kit": "New kit", "Morceau": "Song", "Nom du kit": "Kit name", "Meilleure qualité (environ 3 fois plus long)": "Best quality (about 3 times longer)",
    "Envoyer et créer le kit": "Send and make the kit", "Arrêter": "Stop", "Banque A : le kit": "Bank A: the kit", "Clique un pad pour l'écouter.": "Click a pad to hear it.",
    "Banque B : les stems": "Bank B: the stems", "Télécharger le kit (.zip)": "Download the kit (.zip)", "Un autre morceau": "Another song",
    "Kits déjà créés": "Kits made before", "Actualiser": "Refresh", "Choisis un morceau.": "Choose a song.", "Envoi du morceau…": "Sending the song…",
    "Lecture du morceau…": "Reading the song…", "Séparation des stems": "Separating the stems", "morceau": "piece", "Découpe du kit…": "Cutting the kit…",
    "encore environ": "about", "restantes": "left", "Kit prêt": "Kit ready", "Arrêté.": "Stopped.", "Échec": "Failed",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "On the MPC: sample browser, Banks folder, bank",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "The card is lent to the computer: take it back on the MPC first.",
    "Aucun kit pour l'instant.": "No kits yet.", "zip": "zip", "Écouter": "Play", "Arrêter": "Stop", "Télécharger": "Download", "pad vide": "empty pad", "Jouer dans Beat-Train": "Play in Beat-Train", "Créer pour Beat-Train": "Make for Beat-Train", "Supprimer": "Delete", "Rien à supprimer.": "Nothing to delete.", "Supprimer définitivement de la carte SD :": "Delete from the SD card for good:", "Cette suppression ne peut pas être annulée.": "This cannot be undone.", "Partition Beat-Train…": "Beat-Train chart…", "Clique un pad pour l'écouter et le recadrer.": "Click a pad to hear it and trim it.", "Écouter la découpe": "Play the cut", "Enregistrer": "Save", "Fermer": "Close", "Ajuster": "Fit", "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "Wheel or ＋ / − to zoom, drag beside the lines to move.", "Banques C à F": "Banks C to F", "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "The kit is laid out as Beat-Train: 1 snare, 2 hi-hat, 3 tom, 4 cymbal, 5 kick, 8 floor tom. Bank C: the same kit in the MPC's order (kicks on 1 and 2). Banks D, E and F: 16 chops of the bass, the music and the vocals, bar by bar on the tempo (empty vocals get no bank).", "Pad": "Pad", "Recherche du son dans la piste de batterie…": "Finding the sound in the drum stem…", "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "Drag the green line (start) and the red line (end), then Save.", "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "Sound not found in the drum stem: only the sound's own start and end can be trimmed.", "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "Saved. On the MPC, load the bank again to hear the new sound."},
  de: {"Séparer sur": "Trennen auf", "ce PC (rapide)": "diesem PC (schnell)", "la MPC (plus lent, sans le PC)": "der MPC (langsamer, ohne PC)", "Chargement du modèle de séparation (78 Mo, une seule fois)…": "Trennmodell wird geladen (78 MB, nur einmal)…", "Pas de modèle de séparation sur la carte": "Kein Trennmodell auf der Karte", "Préparation de la séparation…": "Trennung wird vorbereitet…", "Séparation sur ce PC": "Trennung auf diesem PC", "Envoi des stems au MPC": "Stems werden an die MPC gesendet", "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Wähle einen Song (MP3, WAV, FLAC, Ogg, AIFF, M4A, höchstens 10 Min.): dieser PC trennt ihn in 4 Stems und sendet sie an die MPC, die die Drum-Schläge zu einem 16-Pad-Kit schneidet und als Bank speichert.", "Conversion du morceau en WAV…": "Song wird in WAV umgewandelt…", "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "Dieser Browser kann die Datei nicht lesen: wandle sie in MP3 oder WAV um.", "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "die MPC antwortet nicht (per USB verbunden, Perfect'OS an?)", "Morceau → Kit": "Song → Kit", "Un morceau en stems et en kit de batterie": "Ein Song als Stems und Drum-Kit",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.":
      "Sende eine MP3 (oder WAV, FLAC, Ogg, AIFF, M4A, höchstens 10 Min.): die MPC trennt sie in 4 Stems, schneidet die Drum-Schläge zu einem 16-Pad-Kit und speichert es als Bank.",
    "Nouveau kit": "Neues Kit", "Morceau": "Song", "Nom du kit": "Kit-Name", "Meilleure qualité (environ 3 fois plus long)": "Beste Qualität (etwa 3-mal länger)",
    "Envoyer et créer le kit": "Senden und Kit erstellen", "Arrêter": "Stopp", "Banque A : le kit": "Bank A: das Kit", "Clique un pad pour l'écouter.": "Klicke ein Pad zum Anhören.",
    "Banque B : les stems": "Bank B: die Stems", "Télécharger le kit (.zip)": "Kit herunterladen (.zip)", "Un autre morceau": "Anderer Song",
    "Kits déjà créés": "Bisherige Kits", "Actualiser": "Aktualisieren", "Choisis un morceau.": "Wähle einen Song.", "Envoi du morceau…": "Song wird gesendet…",
    "Lecture du morceau…": "Song wird gelesen…", "Séparation des stems": "Stems werden getrennt", "morceau": "Teil", "Découpe du kit…": "Kit wird geschnitten…",
    "encore environ": "noch etwa", "restantes": "", "Kit prêt": "Kit fertig", "Arrêté.": "Gestoppt.", "Échec": "Fehlgeschlagen",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "Auf der MPC: Sample-Browser, Ordner Banks, Bank",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "Die Karte ist am Computer: hole sie zuerst auf der MPC zurück.",
    "Aucun kit pour l'instant.": "Noch keine Kits.", "zip": "zip", "Écouter": "Anhören", "Arrêter": "Stopp", "Télécharger": "Herunterladen", "pad vide": "leeres Pad", "Jouer dans Beat-Train": "In Beat-Train spielen", "Créer pour Beat-Train": "Für Beat-Train erstellen", "Supprimer": "Löschen", "Rien à supprimer.": "Nichts zu löschen.", "Supprimer définitivement de la carte SD :": "Endgültig von der SD-Karte löschen:", "Cette suppression ne peut pas être annulée.": "Das lässt sich nicht rückgängig machen.", "Partition Beat-Train…": "Beat-Train-Noten…", "Clique un pad pour l'écouter et le recadrer.": "Klick ein Pad zum Anhören und Zuschneiden.", "Écouter la découpe": "Schnitt anhören", "Enregistrer": "Speichern", "Fermer": "Schließen", "Ajuster": "Einpassen", "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "Mausrad oder ＋ / − zum Zoomen, neben den Linien ziehen zum Verschieben.", "Banques C à F": "Bänke C bis F", "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "Das Kit liegt wie Beat-Train: 1 Snare, 2 Hi-Hat, 3 Tom, 4 Becken, 5 Bassdrum, 8 Standtom. Bank C: dasselbe Kit in MPC-Reihenfolge (Bassdrums auf 1 und 2). Bänke D, E und F: 16 Chops von Bass, Musik und Gesang, Takt für Takt im Tempo (leerer Gesang bekommt keine Bank).", "Pad": "Pad", "Recherche du son dans la piste de batterie…": "Suche den Klang in der Drum-Spur…", "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "Zieh die grüne Linie (Anfang) und die rote (Ende), dann Speichern.", "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "Klang nicht in der Drum-Spur gefunden: nur Anfang und Ende des Klangs selbst lassen sich zuschneiden.", "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "Gespeichert. Lade die Bank auf dem MPC neu, um den neuen Klang zu hören."},
  it: {"Séparer sur": "Separa su", "ce PC (rapide)": "questo PC (veloce)", "la MPC (plus lent, sans le PC)": "la MPC (più lento, senza PC)", "Chargement du modèle de séparation (78 Mo, une seule fois)…": "Caricamento del modello di separazione (78 MB, una volta sola)…", "Pas de modèle de séparation sur la carte": "Nessun modello di separazione sulla scheda", "Préparation de la séparation…": "Preparazione della separazione…", "Séparation sur ce PC": "Separazione su questo PC", "Envoi des stems au MPC": "Invio degli stem alla MPC", "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Scegli un brano (MP3, WAV, FLAC, Ogg, AIFF, M4A, massimo 10 min): questo PC lo separa in 4 stem e li invia alla MPC, che taglia i colpi di batteria in un kit da 16 pad e lo salva come banco.", "Conversion du morceau en WAV…": "Conversione del brano in WAV…", "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "Questo browser non legge il file: convertilo in MP3 o WAV.", "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "la MPC non risponde (collegata via USB, Perfect'OS acceso?)", "Morceau → Kit": "Brano → Kit", "Un morceau en stems et en kit de batterie": "Un brano in stem e kit di batteria",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.":
      "Invia un MP3 (o WAV, FLAC, Ogg, AIFF, M4A, massimo 10 min): la MPC lo separa in 4 stem, taglia i colpi di batteria in un kit da 16 pad e lo salva come banco.",
    "Nouveau kit": "Nuovo kit", "Morceau": "Brano", "Nom du kit": "Nome del kit", "Meilleure qualité (environ 3 fois plus long)": "Qualità migliore (circa 3 volte più lungo)",
    "Envoyer et créer le kit": "Invia e crea il kit", "Arrêter": "Ferma", "Banque A : le kit": "Banco A: il kit", "Clique un pad pour l'écouter.": "Clicca un pad per ascoltarlo.",
    "Banque B : les stems": "Banco B: gli stem", "Télécharger le kit (.zip)": "Scarica il kit (.zip)", "Un autre morceau": "Un altro brano",
    "Kits déjà créés": "Kit già creati", "Actualiser": "Aggiorna", "Choisis un morceau.": "Scegli un brano.", "Envoi du morceau…": "Invio del brano…",
    "Lecture du morceau…": "Lettura del brano…", "Séparation des stems": "Separazione degli stem", "morceau": "parte", "Découpe du kit…": "Taglio del kit…",
    "encore environ": "circa", "restantes": "rimanenti", "Kit prêt": "Kit pronto", "Arrêté.": "Fermato.", "Échec": "Errore",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "Sulla MPC: browser dei sample, cartella Banks, banco",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "La scheda è prestata al computer: riprendila prima sulla MPC.",
    "Aucun kit pour l'instant.": "Ancora nessun kit.", "zip": "zip", "Écouter": "Ascolta", "Arrêter": "Stop", "Télécharger": "Scarica", "pad vide": "pad vuoto", "Jouer dans Beat-Train": "Suona in Beat-Train", "Créer pour Beat-Train": "Crea per Beat-Train", "Supprimer": "Elimina", "Rien à supprimer.": "Niente da eliminare.", "Supprimer définitivement de la carte SD :": "Eliminare definitivamente dalla scheda SD:", "Cette suppression ne peut pas être annulée.": "Non si può annullare.", "Partition Beat-Train…": "Spartito Beat-Train…", "Clique un pad pour l'écouter et le recadrer.": "Clicca un pad per ascoltarlo e rifilarlo.", "Écouter la découpe": "Ascolta il taglio", "Enregistrer": "Salva", "Fermer": "Chiudi", "Ajuster": "Adatta", "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "Rotellina o ＋ / − per lo zoom, trascina accanto alle linee per spostarti.", "Banques C à F": "Banchi da C a F", "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "Il kit è disposto come Beat-Train: 1 rullante, 2 charleston, 3 tom, 4 piatto, 5 cassa, 8 timpano. Banco C: lo stesso kit nell'ordine MPC (casse su 1 e 2). Banchi D, E e F: 16 chop di basso, musica e voci, battuta per battuta sul tempo (voci vuote: nessun banco).", "Pad": "Pad", "Recherche du son dans la piste de batterie…": "Cerco il suono nella traccia di batteria…", "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "Trascina la linea verde (inizio) e quella rossa (fine), poi Salva.", "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "Suono non trovato nella traccia di batteria: si rifilano solo inizio e fine del suono stesso.", "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "Salvato. Sul MPC ricarica il banco per sentire il nuovo suono."},
  es: {"Séparer sur": "Separar en", "ce PC (rapide)": "este PC (rápido)", "la MPC (plus lent, sans le PC)": "la MPC (más lento, sin el PC)", "Chargement du modèle de séparation (78 Mo, une seule fois)…": "Cargando el modelo de separación (78 MB, solo una vez)…", "Pas de modèle de séparation sur la carte": "No hay modelo de separación en la tarjeta", "Préparation de la séparation…": "Preparando la separación…", "Séparation sur ce PC": "Separando en este PC", "Envoi des stems au MPC": "Enviando los stems a la MPC", "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Elige una canción (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min como máximo): este PC la separa en 4 stems y los envía a la MPC, que corta los golpes de batería en un kit de 16 pads y lo guarda como banco.", "Conversion du morceau en WAV…": "Convirtiendo la canción a WAV…", "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "Este navegador no puede leer el archivo: conviértelo a MP3 o WAV.", "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "la MPC no responde (conectada por USB, ¿Perfect'OS encendido?)", "Morceau → Kit": "Canción → Kit", "Un morceau en stems et en kit de batterie": "Una canción en stems y kit de batería",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.":
      "Envía un MP3 (o WAV, FLAC, Ogg, AIFF, M4A, 10 min como máximo): la MPC lo separa en 4 stems, corta los golpes de batería en un kit de 16 pads y lo guarda como banco.",
    "Nouveau kit": "Nuevo kit", "Morceau": "Canción", "Nom du kit": "Nombre del kit", "Meilleure qualité (environ 3 fois plus long)": "Mejor calidad (unas 3 veces más largo)",
    "Envoyer et créer le kit": "Enviar y crear el kit", "Arrêter": "Parar", "Banque A : le kit": "Banco A: el kit", "Clique un pad pour l'écouter.": "Haz clic en un pad para oírlo.",
    "Banque B : les stems": "Banco B: los stems", "Télécharger le kit (.zip)": "Descargar el kit (.zip)", "Un autre morceau": "Otra canción",
    "Kits déjà créés": "Kits creados", "Actualiser": "Actualizar", "Choisis un morceau.": "Elige una canción.", "Envoi du morceau…": "Enviando la canción…",
    "Lecture du morceau…": "Leyendo la canción…", "Séparation des stems": "Separando los stems", "morceau": "parte", "Découpe du kit…": "Cortando el kit…",
    "encore environ": "unos", "restantes": "restantes", "Kit prêt": "Kit listo", "Arrêté.": "Parado.", "Échec": "Error",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "En la MPC: navegador de samples, carpeta Banks, banco",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "La tarjeta está prestada al ordenador: recupérala primero en la MPC.",
    "Aucun kit pour l'instant.": "Aún no hay kits.", "zip": "zip", "Écouter": "Escuchar", "Arrêter": "Detener", "Télécharger": "Descargar", "pad vide": "pad vacío", "Jouer dans Beat-Train": "Tocar en Beat-Train", "Créer pour Beat-Train": "Crear para Beat-Train", "Supprimer": "Eliminar", "Rien à supprimer.": "Nada que eliminar.", "Supprimer définitivement de la carte SD :": "Eliminar definitivamente de la tarjeta SD:", "Cette suppression ne peut pas être annulée.": "No se puede deshacer.", "Partition Beat-Train…": "Partitura Beat-Train…", "Clique un pad pour l'écouter et le recadrer.": "Haz clic en un pad para oírlo y recortarlo.", "Écouter la découpe": "Escuchar el corte", "Enregistrer": "Guardar", "Fermer": "Cerrar", "Ajuster": "Ajustar", "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "Rueda o ＋ / − para hacer zoom, arrastra junto a las líneas para moverte.", "Banques C à F": "Bancos C a F", "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "El kit está ordenado como Beat-Train: 1 caja, 2 charles, 3 tom, 4 platillo, 5 bombo, 8 tom de suelo. Banco C: el mismo kit en el orden MPC (bombos en 1 y 2). Bancos D, E y F: 16 chops del bajo, la música y las voces, compás a compás al tempo (voces vacías: sin banco).", "Pad": "Pad", "Recherche du son dans la piste de batterie…": "Buscando el sonido en la pista de batería…", "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "Arrastra la línea verde (inicio) y la roja (final), luego Guardar.", "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "Sonido no encontrado en la pista de batería: solo se recortan el inicio y el final del propio sonido.", "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "Guardado. En el MPC, vuelve a cargar el banco para oír el nuevo sonido."},
};

window.addEventListener("DOMContentLoaded", () => {
  const lang = document.documentElement.lang || "fr";
  const LOAD_WORDS = { // Load on the MPC (POST /songkit/load)
    en: {"Charger sur la MPC": "Load on the MPC", "Le projet en cours a des changements non enregistrés :": "The current project has unsaved changes:",
      "Enregistrer puis charger": "Save, then load", "Charger sans enregistrer": "Load without saving", "Annuler": "Cancel",
      "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "A new project opens on the MPC with this kit on track 1.",
      "Chargé sur la MPC : nouveau projet": "Loaded on the MPC: new project", "sans nom": "untitled"},
    de: {"Charger sur la MPC": "Auf den MPC laden", "Le projet en cours a des changements non enregistrés :": "Das aktuelle Projekt hat ungespeicherte Änderungen:",
      "Enregistrer puis charger": "Speichern, dann laden", "Charger sans enregistrer": "Ohne Speichern laden", "Annuler": "Abbrechen",
      "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "Ein neues Projekt öffnet sich auf dem MPC, mit diesem Kit auf Spur 1.",
      "Chargé sur la MPC : nouveau projet": "Auf den MPC geladen: neues Projekt", "sans nom": "ohne Namen"},
    it: {"Charger sur la MPC": "Carica sul MPC", "Le projet en cours a des changements non enregistrés :": "Il progetto attuale ha modifiche non salvate:",
      "Enregistrer puis charger": "Salva, poi carica", "Charger sans enregistrer": "Carica senza salvare", "Annuler": "Annulla",
      "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "Sul MPC si apre un nuovo progetto con questo kit sulla traccia 1.",
      "Chargé sur la MPC : nouveau projet": "Caricato sul MPC: nuovo progetto", "sans nom": "senza nome"},
    es: {"Charger sur la MPC": "Cargar en el MPC", "Le projet en cours a des changements non enregistrés :": "El proyecto actual tiene cambios sin guardar:",
      "Enregistrer puis charger": "Guardar y cargar", "Charger sans enregistrer": "Cargar sin guardar", "Annuler": "Cancelar",
      "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "Se abre un proyecto nuevo en el MPC con este kit en la pista 1.",
      "Chargé sur la MPC : nouveau projet": "Cargado en el MPC: proyecto nuevo", "sans nom": "sin nombre"},
  };
  for (const l in LOAD_WORDS) SK_WORDS[l] = Object.assign(SK_WORDS[l] || {}, LOAD_WORDS[l]);
  const T = s => (SK_WORDS[lang] && s in SK_WORDS[lang]) ? SK_WORDS[lang][s] : s;
  const el = id => document.getElementById(id);
  document.querySelectorAll("#sk [data-t]").forEach(n => { n.textContent = T(n.textContent.trim()); });
  const IMPORTS = "PerfectOS/Samples", KITS = "PerfectOS/Samples/Song Kits";
  const post = (path) => fetch(path, {method: "POST", headers: {"X-Melodee": "1"}, body: ""});
  const show = (id, on) => { el(id).hidden = !on; };
  const error = text => { el("sk-error").textContent = text; show("sk-error", !!text); };
  const fileUrl = (path, save) => "/file?path=" + encodeURIComponent(path) + (save ? "&save=1" : "");
  const base = path => path.split("/").pop().replace(/\.[^.]+$/, "");
  const minutes = s => s >= 90 ? Math.round(s / 60) + " min" : s + " s";

  el("sk-file").addEventListener("change", () => {
    const f = el("sk-file").files[0];
    if (f && !el("sk-name").value) el("sk-name").value = f.name.replace(/\.[^.]+$/, "").slice(0, 20);
  });

  const MPC_READS = /\.(mp3|wav|flac|ogg|oga|aif|aiff)$/i;
  // ---- files to the card
  function upload(file, folder, onProgress) {
    return new Promise((done, failed) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/upload?path=" + encodeURIComponent(folder) + "&name=" + encodeURIComponent(file.name));
      xhr.setRequestHeader("X-Melodee", "1");
      xhr.upload.onprogress = e => { if (e.lengthComputable) onProgress(e.loaded / e.total); };
      xhr.onload = () => { let r = {}; try { r = JSON.parse(xhr.responseText); } catch (e) {}
        xhr.status === 200 ? done(r.name) : failed(new Error(r.error === "card-lent" ? T("La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.") : (r.error || xhr.statusText))); };
      xhr.onerror = () => failed(new Error(T("le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)")));
      xhr.send(file);
    });
  }
  const bar = (fraction, sending) => { el("sk-bar").style.width = Math.round(Math.min(1, fraction) * 100) + "%"; el("sk-bar").classList.toggle("sending", !!sending); };
  const working = (title, word) => { el("sk-work-title").textContent = title; if (word !== undefined) el("sk-work-word").textContent = word; };
  const RATE = 44100, MOST = 600 * RATE;

  async function decode(file) { // the song at 44.1 kHz, at most ten minutes: [left, right]
    const ctx = new (window.AudioContext || window.webkitAudioContext)({sampleRate: RATE});
    let audio;
    try { audio = await ctx.decodeAudioData(await file.arrayBuffer()); }
    catch (e) { throw new Error(T("Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.")); }
    finally { ctx.close(); }
    const n = Math.min(audio.length, MOST);
    const left = audio.getChannelData(0).slice(0, n), right = (audio.numberOfChannels > 1 ? audio.getChannelData(1) : audio.getChannelData(0)).slice(0, n);
    return [left, right];
  }
  function wav16(channels, frames, name) { // interleaved 16-bit stereo, as a file
    const out = new DataView(new ArrayBuffer(44 + frames * 4));
    const text = (at, t) => { for (let i = 0; i < t.length; ++i) out.setUint8(at + i, t.charCodeAt(i)); };
    text(0, "RIFF"); out.setUint32(4, 36 + frames * 4, true); text(8, "WAVEfmt "); out.setUint32(16, 16, true);
    out.setUint16(20, 1, true); out.setUint16(22, 2, true); out.setUint32(24, RATE, true); out.setUint32(28, RATE * 4, true);
    out.setUint16(32, 4, true); out.setUint16(34, 16, true); text(36, "data"); out.setUint32(40, frames * 4, true);
    new Int16Array(out.buffer, 44, frames * 2).set(channels.subarray(0, frames * 2));
    return new File([out.buffer], name, {type: "audio/wav"});
  }

  // ---- the model: from the MPC the first time (78 MB), then kept in this browser (IndexedDB)
  const db = () => new Promise((done, failed) => {
    const r = indexedDB.open("perfectos", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("files");
    r.onsuccess = () => done(r.result); r.onerror = () => failed(r.error);
  });
  async function kept(key, value) {
    try {
      const d = await db();
      return await new Promise((done) => {
        const t = d.transaction("files", value === undefined ? "readonly" : "readwrite").objectStore("files");
        const r = value === undefined ? t.get(key) : t.put(value, key);
        r.onsuccess = () => done(r.result); r.onerror = () => done(undefined);
      });
    } catch (e) { return undefined; }
  }
  async function model() {
    const have = await kept("spleeter-4stems");
    if (have && have.byteLength > 1e6) return have;
    working(T("Chargement du modèle de séparation (78 Mo, une seule fois)…"), "");
    const r = await fetch("/stems/model", {cache: "no-store"});
    if (!r.ok) throw new Error(T("Pas de modèle de séparation sur la carte"));
    const total = +r.headers.get("Content-Length") || 78581816, reader = r.body.getReader(), parts = [];
    let got = 0;
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      parts.push(value); got += value.length;
      bar(got / total, true); el("sk-work-word").textContent = Math.round(got / 1048576) + " / " + Math.round(total / 1048576) + " Mo";
    }
    const all = new Uint8Array(got);
    let at = 0;
    for (const p of parts) { all.set(p, at); at += p.length; }
    await kept("spleeter-4stems", all.buffer);
    return all.buffer;
  }

  // ---- the separation on this computer: workers holding the four networks, one coordinating, pieces of 60 s
  let stopping = false, pool = [];
  const PIECE = 60 * RATE, OVERLAP = 2 * RATE;
  async function separate(left, right, best) {
    const weights = await model();
    const head = new DataView(weights);
    const count = head.getUint32(12, true);
    const perNet = Math.max(1, Math.min(2, Math.floor(((navigator.hardwareConcurrency || 4) - 1) / 4)));
    working(T("Préparation de la séparation…"), "");
    const make = () => { const w = new Worker("/stems-worker.js"); pool.push(w); return w; };
    const message = (w, type) => new Promise((done, failed) => {
      const on = e => { if (e.data.type === type || e.data.type === "error") { w.removeEventListener("message", on); e.data.type === "error" ? failed(new Error(e.data.error)) : done(e.data); } };
      w.addEventListener("message", on);
    });
    const nets = [];
    for (let k = 0; k < 4; k++) for (let j = 0; j < perNet; j++) {
      const w = make();
      const halves = weights.slice(16 + k * count * 2, 16 + (k + 1) * count * 2);
      const ready = message(w, "ready");
      w.postMessage({type: "net", halves}, [halves]);
      nets.push({w, net: k});
      if (!(await ready).ok) throw new Error("model");
    }
    const coord = make();
    const total = left.length, step = PIECE - OVERLAP;
    const pieces = total <= PIECE ? 1 : 1 + Math.ceil((total - PIECE) / step);
    const out = [0, 1, 2, 3].map(() => new Int16Array(total * 2));
    let written = 0;
    const tail = [null, null, null, null];
    const started = performance.now();
    for (let p = 0; p < pieces; p++) {
      if (stopping) throw new Error("stopped");
      const from = p * step, to = Math.min(total, from + PIECE), n = to - from, last = to >= total;
      let piece = [left.slice(from, to), right.slice(from, to)];
      if (n < RATE) piece = piece.map(x => { const y = new Float32Array(RATE); y.set(x); return y; });
      const runsMsg = message(coord, "runs");
      coord.postMessage({type: "piece", left: piece[0], right: piece[1], best: best ? 1 : 0}, [piece[0].buffer, piece[1].buffer]);
      const {runs, levels} = await runsMsg;
      // Each run to the four networks; the masks back to the coordinator as they come.
      let masks = 0;
      await new Promise((done, failed) => {
        const each = nets.filter((x, i) => true);
        const on = e => {
          if (e.data.type === "error") { failed(new Error(e.data.error)); return; }
          if (e.data.type !== "mask") return;
          coord.postMessage({type: "mask", run: e.data.run, net: e.data.net, mask: e.data.mask}, [e.data.mask.buffer]);
          masks++;
          const done_ = (p + masks / (runs * 4)) / pieces, spent = (performance.now() - started) / 1000;
          bar(done_ * 0.8);
          working(T("Séparation sur ce PC") + (pieces > 1 ? " · " + T("morceau") + " " + (p + 1) + "/" + pieces : ""),
                  Math.round(done_ * 100) + " %" + (done_ > 0.03 ? " · " + T("encore environ") + " " + minutes(Math.round(spent / done_ * (1 - done_)) + 1) + (T("restantes") ? " " + T("restantes") : "") : ""));
          if (stopping) { failed(new Error("stopped")); return; }
          if (masks === runs * 4) { each.forEach(x => x.w.removeEventListener("message", on)); done(); }
        };
        each.forEach(x => x.w.addEventListener("message", on));
        for (let r = 0; r < runs; r++)
          for (let k = 0; k < 4; k++) {
            const mine = nets.filter(x => x.net === k), w = mine[r % mine.length].w;
            const level = k === 3 ? levels[r] : levels[r].slice();
            w.postMessage({type: "run", run: r, net: k, level, best: best ? 1 : 0}, [level.buffer]);
          }
      });
      const stemsMsg = message(coord, "stems");
      coord.postMessage({type: "stems", frames: Math.max(n, RATE)});
      const {stems} = await stemsMsg;
      // Into the whole song: the piece's start crossfaded with the last one's overlap, its own overlap kept for the next.
      const len = Math.max(n, RATE);
      for (let s = 0; s < 4; s++) {
        const L = stems[s].subarray(0, len), R = stems[s].subarray(len, 2 * len), o = out[s];
        const fade = tail[s] ? Math.min(tail[s][0].length, n) : 0;
        const keep = last ? 0 : OVERLAP;
        for (let i = 0; i < n - keep; i++) {
          let l = L[i], r = R[i];
          if (i < fade) { const w = (i + 1) / (fade + 1); l = tail[s][0][i] * (1 - w) + l * w; r = tail[s][1][i] * (1 - w) + r * w; }
          o[2 * (written + i)] = Math.max(-1, Math.min(1, l)) * 32767;
          o[2 * (written + i) + 1] = Math.max(-1, Math.min(1, r)) * 32767;
        }
        tail[s] = keep ? [L.slice(n - keep, n), R.slice(n - keep, n)] : null;
      }
      written += n - (last ? 0 : OVERLAP);
      if (last) break;
    }
    return {stems: out, frames: written};
  }
  const stopPool = () => { pool.forEach(w => w.terminate()); pool = []; };

  el("sk-go").addEventListener("click", async () => {
    const file = el("sk-file").files[0];
    if (!file) { error(T("Choisis un morceau.")); return; }
    error("");
    stopping = false;
    window.perfectosBusy = true;
    show("sk-start", false); show("sk-done", false); show("sk-work", true);
    const name = el("sk-name").value.trim() || file.name.replace(/\.[^.]+$/, "").slice(0, 20);
    const best = el("sk-best").checked;
    try {
      if (el("sk-where").value === "pc") {
        working(T("Lecture du morceau…"), file.name);
        const [left, right] = await decode(file);
        const {stems, frames} = await separate(left, right, best);
        stopPool();
        await post("/mkdir?path=" + encodeURIComponent(IMPORTS) + "&name=Stems");
        const words = ["DRUMS", "BASS", "MUSIC", "VOCALS"], sent = [];
        for (let s = 0; s < 4; s++) {
          if (stopping) throw new Error("stopped");
          working(T("Envoi des stems au MPC") + " (" + (s + 1) + "/4)", name + " " + words[s]);
          const got = await upload(wav16(stems[s], frames, name + " " + words[s] + ".wav"), IMPORTS + "/Stems", f => bar(0.8 + 0.15 * (s + f) / 4, true));
          sent.push(IMPORTS + "/Stems/" + got);
        }
        const q = ["drums", "bass", "music", "vocals"].map((k, s) => k + "=" + encodeURIComponent(sent[s])).join("&");
        const r = await post("/songkit/kit?" + q + "&name=" + encodeURIComponent(name));
        const j = await r.json();
        if (!r.ok) throw new Error(j.error === "card-lent" ? T("La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.") : j.error);
      } else {
        let song = file;
        if (!MPC_READS.test(file.name)) {
          working(T("Conversion du morceau en WAV…"), file.name);
          const [left, right] = await decode(file);
          const both = new Int16Array(left.length * 2);
          for (let i = 0; i < left.length; i++) { both[2 * i] = Math.max(-1, Math.min(1, left[i])) * 32767; both[2 * i + 1] = Math.max(-1, Math.min(1, right[i])) * 32767; }
          song = wav16(both, left.length, file.name.replace(/\.[^.]+$/, "") + ".wav");
        }
        working(T("Envoi du morceau…"), song.name);
        await post("/mkdir?path=" + encodeURIComponent(IMPORTS) + "&name=Imports"); // there already: refused, fine
        const got = await upload(song, IMPORTS + "/Imports", f => bar(f, true));
        const r = await post("/songkit/start?path=" + encodeURIComponent(IMPORTS + "/Imports/" + got) + "&name=" + encodeURIComponent(name) + "&best=" + (best ? "1" : "0"));
        const j = await r.json();
        if (!r.ok) throw new Error(j.error === "card-lent" ? T("La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.") : j.error);
      }
      watch();
    } catch (e) {
      stopPool();
      window.perfectosBusy = false;
      show("sk-work", false); show("sk-start", true);
      error(e.message === "stopped" ? T("Arrêté.") : T("Échec") + " : " + e.message);
    }
  });

  el("sk-stop").addEventListener("click", () => {
    if (pool.length) { // the separation on this PC: its workers stopped, the page back to the start
      stopping = true; stopPool(); window.perfectosBusy = false;
      show("sk-work", false); show("sk-start", true); error(T("Arrêté."));
      return;
    }
    stopping = true; post("/songkit/stop");
  });
  el("sk-again").addEventListener("click", () => { stop(); show("sk-done", false); show("sk-start", true); el("sk-file").value = ""; el("sk-name").value = ""; });

  // ---- how far it is
  let watching = false;
  async function watch() {
    if (watching) return;
    watching = true;
    window.perfectosBusy = true;
    show("sk-start", false); show("sk-work", true);
    for (;;) {
      let s = null;
      try { const r = await fetch("/songkit/status", {cache: "no-store"}); if (r.ok) s = await r.json(); } catch (e) {}
      if (s) {
        if (!s.busy) { finish(s); break; }
        bar(s.fraction);
        const left = s.seconds_left ? " · " + T("encore environ") + " " + minutes(s.seconds_left) + (T("restantes") ? " " + T("restantes") : "") : "";
        if (s.phase === "read") el("sk-work-title").textContent = T("Lecture du morceau…");
        else if (s.phase === "stems") el("sk-work-title").textContent = T("Séparation des stems") + (s.pieces > 1 ? " · " + T("morceau") + " " + s.piece + "/" + s.pieces : "");
        else if (s.phase === "chart") el("sk-work-title").textContent = T("Partition Beat-Train…");
        else el("sk-work-title").textContent = T("Découpe du kit…");
        el("sk-work-word").textContent = s.name + " · " + Math.round(s.fraction * 100) + " %" + left;
      }
      await new Promise(f => setTimeout(f, 1000));
    }
    watching = false;
    window.perfectosBusy = false;
  }

  function finish(s) {
    show("sk-work", false);
    if (s.error) {
      show("sk-start", true);
      error(s.error === "stopped" ? T("Arrêté.") : T("Échec") + " : " + s.error);
      return;
    }
    if (s.phase !== "done") { show("sk-start", true); return; }
    if (!s.pads || !s.pads.length) { show("sk-start", true); list(); return; } // a Beat-Train song for a kit made before
    showKit(s.name + (s.bpm ? " · " + s.bpm + " BPM" : ""), s.kit, s.pads, s.stems, s.bank, s.beattrain);
    list();
  }

  // ---- a kit: its pads to hear (pad 13 top left, as on the MPC), its stems, its zip
  // One sound at a time. A stem's button is its stop while it plays (onStop puts the button back: ended, stopped,
  // or another sound started).
  let playing = null, onStop = null;
  const stop = () => {
    if (playing) { playing.pause(); playing = null; }
    if (onStop) { const done = onStop; onStop = null; done(); }
  };
  const play = (path, stopped) => {
    stop();
    const audio = new Audio(fileUrl(path));
    playing = audio;
    onStop = stopped || null;
    audio.addEventListener("ended", () => { if (playing === audio) stop(); });
    audio.play().catch(() => { if (playing === audio) stop(); });
  };
  let shown = "";
  function showKit(title, kit, pads, stems, bank, beattrain) {
    stop();
    stopEditVoice();
    edit = null;
    show("sk-edit", false);
    kitStem = (stems && stems[0]) || "";
    el("sk-done-title").textContent = T("Kit prêt") + " : " + title;
    el("sk-done-word").textContent = bank ? T("Sur la MPC : navigateur de samples, dossier Banks, banque") + " « " + bank + " »." : "";
    const box = el("sk-pads");
    box.textContent = "";
    for (let row = 3; row >= 0; --row) for (let col = 0; col < 4; ++col) {
      const pad = row * 4 + col, path = pads[pad] || "";
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sk-pad" + (path ? "" : " empty");
      b.innerHTML = "<b></b><span></span>";
      b.querySelector("b").textContent = pad + 1;
      b.querySelector("span").textContent = path ? base(path).replace(/^.*? ((OPEN HAT|KICK|SNARE|HAT|CYMBAL|PERC) \d+)$/, "$1") : T("pad vide");
      if (path) b.addEventListener("click", () => {
        play(path); b.classList.remove("hit"); void b.offsetWidth; b.classList.add("hit");
        box.querySelectorAll(".sk-pad.picked").forEach(p => p.classList.remove("picked"));
        b.classList.add("picked");
        openEdit(path, pad + 1);
      });
      box.appendChild(b);
    }
    const ul = el("sk-stems");
    ul.textContent = "";
    for (const path of stems || []) {
      if (!path) continue;
      const li = document.createElement("li");
      li.innerHTML = "<span></span> <button type='button' class='quiet'></button> <a></a>";
      li.querySelector("span").textContent = base(path).split(" ").pop();
      const listen = li.querySelector("button");
      listen.textContent = T("Écouter");
      listen.addEventListener("click", () => {
        if (listen.classList.contains("on")) { stop(); return; }
        play(path, () => { listen.classList.remove("on"); listen.textContent = T("Écouter"); });
        listen.classList.add("on");
        listen.textContent = T("Arrêter");
      });
      li.querySelector("a").textContent = T("Télécharger");
      li.querySelector("a").href = fileUrl(path, true);
      ul.appendChild(li);
    }
    el("sk-zip").href = "/songkit/zip?path=" + encodeURIComponent(kit);
    show("sk-bt-play", !!beattrain);
    shown = base(kit);
    show("sk-done", true);
  }

  // ---- a kit sound cut again by hand: the drum stem around it (found by matching its samples, as the MPC cut it
  // from there), a start and an end dragged on its wave, POST /songkit/recut writes it again from the stem (peaks at
  // -1 dB, faded as the kit's sounds). With no stem, the sound itself (its start can then only move later).
  let editCtx = null, editVoice = null, edit = null, kitStem = "";
  const stemCache = {path: "", buf: null};
  const wave = el("sk-wave"), wg = wave.getContext("2d");
  const decodeFile = async path => {
    editCtx = editCtx || new (window.AudioContext || window.webkitAudioContext)({sampleRate: 44100});
    const r = await fetch(fileUrl(path), {cache: "no-store"});
    if (!r.ok) throw new Error(String(r.status));
    return editCtx.decodeAudioData(await r.arrayBuffer());
  };
  // Where `shot` starts in `stem` (frames), or -1: the stem's samples there are the shot's times one gain.
  function locate(shot, stem) {
    const s = shot.getChannelData(0), d = stem.getChannelData(0), n = s.length;
    const lo = Math.min(30, n >> 2), hi = Math.max(lo + 1, n - Math.min(900, n >> 2));
    let p = lo;
    for (let i = lo; i < hi; ++i) if (Math.abs(s[i]) > Math.abs(s[p])) p = i;
    if (Math.abs(s[p]) < 1e-3) return -1;
    const checks = [];
    for (let k = 0; k < 12; ++k) checks.push(lo + Math.floor((hi - lo) * k / 12));
    for (let o = 0; o + n <= d.length; ++o) {
      const v = d[o + p];
      if (Math.abs(v) < 1e-4 || (v > 0) !== (s[p] > 0)) continue;
      const g = s[p] / v;
      let ok = true;
      for (const i of checks) if (Math.abs(s[i] - g * d[o + i]) > 0.003 + 0.02 * Math.abs(s[i])) { ok = false; break; }
      if (ok) return o;
    }
    return -1;
  }
  async function openEdit(path, padNumber) {
    stopEditVoice();
    show("sk-edit", true);
    el("sk-edit-word").textContent = T("Recherche du son dans la piste de batterie…");
    edit = null;
    drawWave();
    try {
      const shot = await decodeFile(path);
      let source = path, buf = shot, from = 0;
      if (kitStem) {
        if (stemCache.path !== kitStem) { stemCache.buf = await decodeFile(kitStem).catch(() => null); stemCache.path = kitStem; }
        const at = stemCache.buf ? locate(shot, stemCache.buf) : -1;
        if (at >= 0) { source = kitStem; buf = stemCache.buf; from = at; }
      }
      const to = from + shot.length, pad = Math.round(0.6 * 44100);
      const view0 = Math.max(0, from - pad), view1 = Math.min(buf.length, Math.max(to + pad, view0 + 2 * 44100));
      edit = {path, padNumber, source, buf, from, to, view0, view1, drag: null};
      el("sk-edit-word").textContent = T("Pad") + " " + padNumber + " · " + (source === path
        ? T("Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.")
        : T("Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer."));
      drawWave();
    } catch (e) { el("sk-edit-word").textContent = T("Échec") + " : " + (e.message || e); }
  }
  function drawWave() {
    const dpr = window.devicePixelRatio || 1, w = Math.max(1, Math.round(wave.clientWidth * dpr)), h = Math.max(1, Math.round(wave.clientHeight * dpr));
    if (wave.width !== w || wave.height !== h) { wave.width = w; wave.height = h; }
    wg.clearRect(0, 0, w, h);
    if (!edit) return;
    const {buf, view0, view1, from, to} = edit, l = buf.getChannelData(0), r = buf.numberOfChannels > 1 ? buf.getChannelData(1) : l;
    const per = (view1 - view0) / w, mid = h / 2, xOf = f => (f - view0) / per;
    let top = 1e-6;
    for (let f = view0; f < view1; f += 4) top = Math.max(top, Math.abs(l[f] + r[f]) / 2);
    for (let x = 0; x < w; ++x) {
      let lo = 0, hi = 0;
      const f0 = Math.floor(view0 + x * per), f1 = Math.min(view1, Math.floor(view0 + (x + 1) * per) + 1);
      for (let f = f0; f < f1; ++f) { const v = (l[f] + r[f]) / 2; if (v < lo) lo = v; if (v > hi) hi = v; }
      const inside = view0 + x * per >= from && view0 + x * per < to;
      wg.fillStyle = inside ? "#BFE3FF" : "#4A4A50";
      wg.fillRect(x, mid - hi / top * mid * 0.92, 1, Math.max(1, (hi - lo) / top * mid * 0.92));
    }
    const line = (f, colour) => { wg.fillStyle = colour; wg.fillRect(Math.round(xOf(f)) - Math.round(dpr), 0, Math.round(2 * dpr), h); };
    line(from, "#46D9B0");
    line(to, "#FE5550");
    wg.fillStyle = "#9A9AA0";
    wg.font = Math.round(11 * dpr) + "px sans-serif";
    wg.fillText(Math.round((to - from) / 44.1) + " ms", 6 * dpr, 14 * dpr);
  }
  const frameAt = ev => {
    const box = wave.getBoundingClientRect();
    return Math.round(edit.view0 + (ev.clientX - box.left) / box.width * (edit.view1 - edit.view0));
  };
  // A press near a line (12 px) drags it; anywhere else drags the view. The wheel zooms around the pointer.
  const pxOf = f => (f - edit.view0) / (edit.view1 - edit.view0) * wave.getBoundingClientRect().width;
  wave.addEventListener("pointerdown", ev => {
    if (!edit) return;
    const f = frameAt(ev), x = ev.clientX - wave.getBoundingClientRect().left;
    const dFrom = Math.abs(pxOf(edit.from) - x), dTo = Math.abs(pxOf(edit.to) - x);
    if (Math.min(dFrom, dTo) <= 12) {
      edit.drag = dFrom <= dTo ? "from" : "to";
      moveHandle(f);
    } else {
      edit.drag = "view";
      edit.grab = {x: ev.clientX, view0: edit.view0, view1: edit.view1};
      wave.style.cursor = "grabbing";
    }
    wave.setPointerCapture(ev.pointerId);
  });
  wave.addEventListener("pointermove", ev => {
    if (!edit) return;
    if (edit.drag === "view") {
      const span = edit.grab.view1 - edit.grab.view0;
      const shift = Math.round(-(ev.clientX - edit.grab.x) / wave.getBoundingClientRect().width * span);
      setView(edit.grab.view0 + shift, edit.grab.view1 + shift);
    } else if (edit.drag) moveHandle(frameAt(ev));
    else {
      const x = ev.clientX - wave.getBoundingClientRect().left;
      wave.style.cursor = Math.min(Math.abs(pxOf(edit.from) - x), Math.abs(pxOf(edit.to) - x)) <= 12 ? "ew-resize" : "grab";
    }
  });
  wave.addEventListener("pointerup", () => { if (edit) { edit.drag = null; wave.style.cursor = ""; } });
  wave.addEventListener("wheel", ev => {
    if (!edit) return;
    ev.preventDefault();
    zoom(ev.deltaY < 0 ? 0.8 : 1.25, frameAt(ev));
  }, {passive: false});
  window.addEventListener("resize", drawWave);
  // The view: at least 256 frames, at most the whole source, kept inside it.
  function setView(v0, v1) {
    const total = edit.buf.length, span = Math.max(256, Math.min(total, Math.round(v1 - v0)));
    v0 = Math.max(0, Math.min(total - span, Math.round(v0)));
    edit.view0 = v0; edit.view1 = v0 + span;
    drawWave();
  }
  function zoom(factor, around) {
    if (!edit) return;
    const at = around === undefined ? (edit.from + edit.to) / 2 : around;
    setView(at - (at - edit.view0) * factor, at + (edit.view1 - at) * factor);
  }
  el("sk-zoom-in").addEventListener("click", () => zoom(0.5));
  el("sk-zoom-out").addEventListener("click", () => zoom(2));
  el("sk-zoom-fit").addEventListener("click", () => {
    if (!edit) return;
    const margin = Math.max(256, Math.round((edit.to - edit.from) * 0.15));
    setView(edit.from - margin, edit.to + margin);
  });
  function moveHandle(f) {
    f = Math.max(0, Math.max(edit.view0, Math.min(edit.view1, f)));
    if (edit.drag === "from") edit.from = Math.min(f, edit.to - 64);
    else edit.to = Math.max(f, edit.from + 64);
    drawWave();
  }
  function stopEditVoice() { if (editVoice) { try { editVoice.stop(); } catch (e) {} editVoice = null; } }
  el("sk-edit-play").addEventListener("click", () => {
    if (!edit) return;
    stop();
    stopEditVoice();
    editCtx.resume();
    const voice = editCtx.createBufferSource();
    voice.buffer = edit.buf;
    voice.connect(editCtx.destination);
    voice.start(0, edit.from / 44100, (edit.to - edit.from) / 44100);
    editVoice = voice;
  });
  el("sk-edit-close").addEventListener("click", () => { stopEditVoice(); edit = null; show("sk-edit", false);
    el("sk-pads").querySelectorAll(".sk-pad.picked").forEach(p => p.classList.remove("picked")); });
  el("sk-edit-save").addEventListener("click", async () => {
    if (!edit) return;
    const q = "path=" + encodeURIComponent(edit.path) + "&source=" + encodeURIComponent(edit.source)
      + "&from=" + Math.max(0, edit.from) + "&length=" + (edit.to - Math.max(0, edit.from));
    const r = await fetch("/songkit/recut?" + q, {method: "POST", headers: {"X-Melodee": "1"}}).catch(() => null);
    if (!r || !r.ok) {
      const why = r ? ((await r.json().catch(() => ({}))).error || r.status) : T("le MPC ne répond pas");
      el("sk-edit-word").textContent = T("Échec") + " : " + why;
      return;
    }
    el("sk-edit-word").textContent = T("Pad") + " " + edit.padNumber + " · " + T("Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.");
    if (edit.source === edit.path) openEdit(edit.path, edit.padNumber); // the sound itself changed: its new wave
    else play(edit.path);
  });

  // ---- the kits made before: each folder of Song Kits, its pads read back from its file names
  async function list() {
    const ul = el("sk-list");
    let entries = [];
    try { const r = await fetch("/list?path=" + encodeURIComponent(KITS), {cache: "no-store"}); if (r.ok) entries = (await r.json()).entries || []; } catch (e) {}
    ul.textContent = "";
    const kits = entries.filter(e => e.dir);
    let songs = new Set();
    try { const r = await fetch("/list?path=" + encodeURIComponent("BeatTrain/Songs"), {cache: "no-store"}); if (r.ok) songs = new Set(((await r.json()).entries || []).filter(e => e.dir).map(e => e.name)); } catch (e) {}
    if (!kits.length) { const li = document.createElement("li"); li.className = "aside"; li.textContent = T("Aucun kit pour l'instant."); ul.appendChild(li); return; }
    for (const k of kits) {
      const li = document.createElement("li");
      li.innerHTML = "<button type='button' class='quiet sk-open'></button> <a class='sk-zip-link'></a> <span class='sk-bt'></span> <button type='button' class='quiet sk-load'></button> <button type='button' class='quiet sk-del'></button>";
      li.querySelector(".sk-open").textContent = k.name;
      li.querySelector(".sk-open").addEventListener("click", () => open(k.name));
      li.querySelector(".sk-zip-link").textContent = T("zip");
      li.querySelector(".sk-zip-link").href = "/songkit/zip?path=" + encodeURIComponent(KITS + "/" + k.name);
      const bt = li.querySelector(".sk-bt");
      if (songs.has(k.name)) {
        bt.innerHTML = "<a href='/beattrain'></a>";
        bt.querySelector("a").textContent = T("Jouer dans Beat-Train");
      } else {
        bt.innerHTML = "<button type='button' class='quiet'></button>";
        bt.querySelector("button").textContent = T("Créer pour Beat-Train");
        bt.querySelector("button").addEventListener("click", () => chart(k.name));
      }
      li.querySelector(".sk-load").textContent = T("Charger sur la MPC");
      li.querySelector(".sk-load").addEventListener("click", () => loadOnMpc(k.name));
      li.querySelector(".sk-del").textContent = T("Supprimer");
      li.querySelector(".sk-del").addEventListener("click", () => remove(k.name));
      ul.appendChild(li);
    }
  }
  const ORDER = ["KICK 1", "KICK 2", "SNARE 1", "SNARE 2", "HAT 1", "HAT 2", "OPEN HAT 1", "SNARE 3"];
  async function open(name) {
    const folder = KITS + "/" + name;
    let files = [];
    try { const r = await fetch("/list?path=" + encodeURIComponent(folder), {cache: "no-store"}); if (r.ok) files = ((await r.json()).entries || []).filter(e => !e.dir && /\.wav$/i.test(e.name)); } catch (e) {}
    const pads = new Array(16).fill(""), rest = [];
    for (const f of files) {
      const label = f.name.slice(name.length + 1).replace(/\.wav$/i, "");
      const at = ORDER.indexOf(label);
      if (at >= 0) pads[at] = folder + "/" + f.name; else rest.push(folder + "/" + f.name);
    }
    for (let p = 8; p < 16 && rest.length; ++p) pads[p] = rest.shift();
    for (let p = 0; p < 16 && rest.length; ++p) if (!pads[p]) pads[p] = rest.shift();
    let onCard = [];
    try { const r = await fetch("/list?path=" + encodeURIComponent("PerfectOS/Samples/Stems"), {cache: "no-store"}); if (r.ok) onCard = ((await r.json()).entries || []).map(e => e.name); } catch (e) {}
    const stems = ["DRUMS", "BASS", "MUSIC", "VOCALS"].map(s => { // .ogg: the demo song's
      const ogg = name + " " + s + ".ogg";
      return "PerfectOS/Samples/Stems/" + (onCard.includes(ogg) ? ogg : name + " " + s + ".wav");
    });
    show("sk-start", true);
    showKit(name, folder, pads, stems, "");
  }
  el("sk-reload").addEventListener("click", list);

  // ---- a kit made before into Beat-Train (its chart from its drum stem, POST /songkit/beattrain)
  async function chart(name) {
    error("");
    const r = await fetch("/songkit/beattrain?name=" + encodeURIComponent(name), {method: "POST", headers: {"X-Melodee": "1"}}).catch(() => null);
    if (!r || !r.ok) { const why = r ? ((await r.json().catch(() => ({}))).error || r.status) : T("le MPC ne répond pas"); alert(T("Échec") + " : " + why); return; }
    watch();
  }

  // ---- a kit loaded on the MPC: a new project, the kit's bank on track 1 (POST /songkit/load). The project open on
  // the MPC is saved first if its owner says so, when it has changes (GET /project).
  function ask(project) {
    return new Promise(done => {
      const d = document.createElement("dialog");
      d.className = "sk-ask";
      d.innerHTML = "<p></p><p><b></b></p><div class='sk-ask-row'><button type='button' data-a='save'></button><button type='button' class='quiet' data-a='nosave'></button><button type='button' class='quiet' data-a=''></button></div>";
      const p = d.querySelectorAll("p");
      p[0].textContent = T("Le projet en cours a des changements non enregistrés :");
      p[1].querySelector("b").textContent = project.name || T("sans nom");
      const b = d.querySelectorAll("button");
      b[0].textContent = T("Enregistrer puis charger"); b[1].textContent = T("Charger sans enregistrer"); b[2].textContent = T("Annuler");
      b.forEach(x => x.addEventListener("click", () => { d.close(); d.remove(); done(x.dataset.a); }));
      d.addEventListener("cancel", () => { d.remove(); done(""); });
      document.body.appendChild(d);
      d.showModal();
    });
  }
  async function loadOnMpc(name) {
    error("");
    let project = {};
    try { const r = await fetch("/project", {cache: "no-store"}); if (r.ok) project = await r.json(); } catch (e) {}
    let save = false;
    if (project.dirty) {
      const answer = await ask(project);
      if (!answer) return;
      save = answer === "save";
    } else if (!confirm(T("Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1."))) return;
    const r = await fetch("/songkit/load?name=" + encodeURIComponent(name) + "&save=" + (save ? 1 : 0), {method: "POST", headers: {"X-Melodee": "1"}}).catch(() => null);
    if (!r || !r.ok) { const why = r ? ((await r.json().catch(() => ({}))).error || r.status) : T("le MPC ne répond pas"); alert(T("Échec") + " : " + why); return; }
    el("sk-done-word").textContent = T("Chargé sur la MPC : nouveau projet") + " « " + name + " ».";
    if (shown !== name) alert(T("Chargé sur la MPC : nouveau projet") + " « " + name + " ».");
  }
  el("sk-load").addEventListener("click", () => { if (shown) loadOnMpc(shown); });

  // ---- a kit deleted: its sounds, its bank, its stems and its Beat-Train song, once the list of them is confirmed
  async function remove(name) {
    let files = [];
    try { const r = await fetch("/songkit/files?name=" + encodeURIComponent(name), {cache: "no-store"}); if (r.ok) files = (await r.json()).files || []; } catch (e) {}
    if (!files.length) { alert(T("Rien à supprimer.")); return; }
    if (!confirm(T("Supprimer définitivement de la carte SD :") + "\n\n" + files.join("\n") + "\n\n" + T("Cette suppression ne peut pas être annulée."))) return;
    const r = await fetch("/songkit/delete?name=" + encodeURIComponent(name), {method: "POST", headers: {"X-Melodee": "1"}}).catch(() => null);
    if (!r || !r.ok) { const why = r ? ((await r.json().catch(() => ({}))).error || r.status) : T("le MPC ne répond pas"); alert(T("Échec") + " : " + why); return; }
    if (shown === name) { stop(); show("sk-done", false); }
    list();
  }

  list();
  fetch("/songkit/status", {cache: "no-store"}).then(r => r.json()).then(s => { if (s.busy) watch(); }).catch(() => {});
});
