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
  pl: {"Séparer sur": "Rozdziel na", "ce PC (rapide)": "tym komputerze (szybko)", "la MPC (plus lent, sans le PC)": "MPC (wolniej, bez komputera)",
    "Chargement du modèle de séparation (78 Mo, une seule fois)…": "Wczytywanie modelu separacji (78 MB, tylko raz)…",
    "Pas de modèle de séparation sur la carte": "Brak modelu separacji na karcie", "Préparation de la séparation…": "Przygotowywanie separacji…",
    "Séparation sur ce PC": "Separacja na tym komputerze", "Envoi des stems au MPC": "Wysyłanie stemów do MPC",
    "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Wybierz utwór (MP3, WAV, FLAC, Ogg, AIFF, M4A, maks. 10 min): ten komputer rozdzieli go na 4 stemy i wyśle je do MPC, które potnie uderzenia perkusji na kit z 16 padami i zapisze go jako bank.",
    "Conversion du morceau en WAV…": "Konwersja utworu do WAV…",
    "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "Ta przeglądarka nie potrafi odczytać tego pliku: przekonwertuj go na MP3 lub WAV.",
    "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "MPC nie odpowiada (podłączone przez USB, Perfect'OS włączony?)", "Morceau → Kit": "Song → Kit",
    "Un morceau en stems et en kit de batterie": "Utwór zamieniony w stemy i kit perkusyjny",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Wyślij MP3 (lub WAV, FLAC, Ogg, AIFF, M4A, maks. 10 min): MPC rozdzieli go na 4 stemy, potnie uderzenia perkusji na kit z 16 padami i zapisze go jako bank.",
    "Nouveau kit": "Nowy kit", "Morceau": "Utwór", "Nom du kit": "Nazwa kitu", "Meilleure qualité (environ 3 fois plus long)": "Najlepsza jakość (około 3 razy dłużej)",
    "Envoyer et créer le kit": "Wyślij i utwórz kit", "Arrêter": "Zatrzymaj", "Banque A : le kit": "Bank A: kit",
    "Clique un pad pour l'écouter.": "Kliknij pad, aby go odsłuchać.", "Banque B : les stems": "Bank B: stemy", "Télécharger le kit (.zip)": "Pobierz kit (.zip)",
    "Un autre morceau": "Inny utwór", "Kits déjà créés": "Utworzone kity", "Actualiser": "Odśwież", "Choisis un morceau.": "Wybierz utwór.",
    "Envoi du morceau…": "Wysyłanie utworu…", "Lecture du morceau…": "Odczytywanie utworu…", "Séparation des stems": "Rozdzielanie na stemy", "morceau": "część",
    "Découpe du kit…": "Wycinanie kitu…", "encore environ": "jeszcze około", "restantes": "", "Kit prêt": "Kit gotowy", "Arrêté.": "Zatrzymano.", "Échec": "Błąd",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "Na MPC: przeglądarka sampli, folder Banks, bank",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "Karta jest udostępniona komputerowi: najpierw odbierz ją na MPC.",
    "Aucun kit pour l'instant.": "Nie ma jeszcze kitów.", "zip": "zip", "Écouter": "Odtwórz", "Télécharger": "Pobierz", "pad vide": "pusty pad",
    "Jouer dans Beat-Train": "Zagraj w Beat-Train", "Créer pour Beat-Train": "Utwórz dla Beat-Train", "Supprimer": "Usuń", "Rien à supprimer.": "Nie ma nic do usunięcia.",
    "Supprimer définitivement de la carte SD :": "Trwale usunąć z karty SD:", "Cette suppression ne peut pas être annulée.": "Tej operacji nie można cofnąć.",
    "Partition Beat-Train…": "Partytura Beat-Train…", "Clique un pad pour l'écouter et le recadrer.": "Kliknij pad, aby go odsłuchać i przyciąć.",
    "Écouter la découpe": "Odtwórz wycinek", "Enregistrer": "Zapisz", "Fermer": "Zamknij", "Ajuster": "Dopasuj",
    "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "Kółko myszy lub ＋ / − powiększa, przeciągnij obok linii, aby przesunąć.",
    "Banques C à F": "Banki od C do F",
    "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "Kit ma układ jak w Beat-Train: 1 werbel, 2 hi-hat, 3 tom, 4 talerz, 5 stopa, 8 floor tom. Bank C: ten sam kit w układzie MPC (stopy na 1 i 2). Banki D, E i F: po 16 chopów basu, muzyki i wokalu, takt po takcie w tempie utworu (pusty wokal nie ma banku).",
    "Pad": "Pad", "Recherche du son dans la piste de batterie…": "Szukanie dźwięku w ścieżce perkusji…",
    "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "Przeciągnij zieloną linię (początek) i czerwoną (koniec), a potem Zapisz.",
    "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "Nie znaleziono dźwięku w ścieżce perkusji: można przyciąć tylko początek i koniec samego dźwięku.",
    "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "Zapisano. Na MPC wczytaj bank ponownie, aby usłyszeć nowy dźwięk."},
  zh: {"Séparer sur": "分离设备", "ce PC (rapide)": "这台电脑（快）", "la MPC (plus lent, sans le PC)": "MPC（较慢，无需电脑）",
    "Chargement du modèle de séparation (78 Mo, une seule fois)…": "正在加载分离模型（78 MB，仅需一次）…", "Pas de modèle de séparation sur la carte": "卡上没有分离模型",
    "Préparation de la séparation…": "正在准备分离…", "Séparation sur ce PC": "正在这台电脑上分离", "Envoi des stems au MPC": "正在将分轨发送到 MPC",
    "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "选择一首歌曲（MP3、WAV、FLAC、Ogg、AIFF、M4A，最长 10 分钟）：这台电脑会把它分离成 4 条分轨并发送到 MPC，MPC 再把鼓点切成 16 个 Pad 的鼓组并保存为 Bank。",
    "Conversion du morceau en WAV…": "正在将歌曲转换为 WAV…", "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "此浏览器无法读取该文件：请将其转换为 MP3 或 WAV。",
    "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "MPC 没有响应（是否已用 USB 连接并启动 Perfect'OS？）", "Morceau → Kit": "Song → Kit",
    "Un morceau en stems et en kit de batterie": "把歌曲变成分轨和鼓组",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "发送一个 MP3（或 WAV、FLAC、Ogg、AIFF、M4A，最长 10 分钟）：MPC 会把它分离成 4 条分轨，把鼓点切成 16 个 Pad 的鼓组并保存为 Bank。",
    "Nouveau kit": "新建鼓组", "Morceau": "歌曲", "Nom du kit": "鼓组名称", "Meilleure qualité (environ 3 fois plus long)": "最佳质量（耗时约 3 倍）", "Envoyer et créer le kit": "发送并创建鼓组",
    "Arrêter": "停止", "Banque A : le kit": "Bank A：鼓组", "Clique un pad pour l'écouter.": "点击 Pad 试听。", "Banque B : les stems": "Bank B：分轨",
    "Télécharger le kit (.zip)": "下载鼓组 (.zip)", "Un autre morceau": "另一首歌曲", "Kits déjà créés": "已创建的鼓组", "Actualiser": "刷新", "Choisis un morceau.": "请选择一首歌曲。",
    "Envoi du morceau…": "正在发送歌曲…", "Lecture du morceau…": "正在读取歌曲…", "Séparation des stems": "正在分离分轨", "morceau": "片段", "Découpe du kit…": "正在切分鼓组…",
    "encore environ": "剩余约", "restantes": "", "Kit prêt": "鼓组已就绪", "Arrêté.": "已停止。", "Échec": "失败",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "在 MPC 上：采样浏览器，Banks 文件夹，Bank",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "卡正由电脑使用：请先在 MPC 上收回。", "Aucun kit pour l'instant.": "还没有鼓组。", "zip": "zip", "Écouter": "播放",
    "Télécharger": "下载", "pad vide": "空 Pad", "Jouer dans Beat-Train": "在 Beat-Train 中演奏", "Créer pour Beat-Train": "为 Beat-Train 创建", "Supprimer": "删除",
    "Rien à supprimer.": "没有可删除的内容。", "Supprimer définitivement de la carte SD :": "从 SD 卡永久删除：", "Cette suppression ne peut pas être annulée.": "此操作无法撤销。",
    "Partition Beat-Train…": "Beat-Train 鼓谱…", "Clique un pad pour l'écouter et le recadrer.": "点击 Pad 试听并修剪。", "Écouter la découpe": "播放切片", "Enregistrer": "保存",
    "Fermer": "关闭", "Ajuster": "适合窗口", "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "滚轮或 ＋ / − 缩放，在线条旁拖动可移动。", "Banques C à F": "Bank C 至 F",
    "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "鼓组按 Beat-Train 排列：1 军鼓，2 踩镲，3 嗵鼓，4 吊镲，5 底鼓，8 落地嗵鼓。Bank C：同一鼓组按 MPC 方式排列（底鼓在 1 和 2）。Bank D、E、F：贝斯、音乐和人声各 16 个切片，按速度逐小节切分（人声为空则没有 Bank）。",
    "Pad": "Pad", "Recherche du son dans la piste de batterie…": "正在鼓分轨中查找该声音…",
    "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "拖动绿线（起点）和红线（终点），然后点“保存”。",
    "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "鼓分轨中未找到该声音：只能修剪声音本身的起点和终点。",
    "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "已保存。在 MPC 上重新加载该 Bank 即可听到新声音。"},
  ja: {"Séparer sur": "分離する場所", "ce PC (rapide)": "このパソコン（速い）", "la MPC (plus lent, sans le PC)": "MPC（遅め、パソコン不要）",
    "Chargement du modèle de séparation (78 Mo, une seule fois)…": "分離モデルを読み込み中（78 MB、初回のみ）…", "Pas de modèle de séparation sur la carte": "カードに分離モデルがありません",
    "Préparation de la séparation…": "分離の準備中…", "Séparation sur ce PC": "このパソコンで分離中", "Envoi des stems au MPC": "ステムをMPCに送信中",
    "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "曲を選んでください（MP3、WAV、FLAC、Ogg、AIFF、M4A、10分まで）。このパソコンが4つのステムに分離してMPCに送り、MPCがドラムの各ヒットを16パッドのキットに切り分けてバンクとして保存します。",
    "Conversion du morceau en WAV…": "曲をWAVに変換中…", "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "このブラウザではこのファイルを読み込めません。MP3かWAVに変換してください。",
    "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "MPCが応答しません（USBで接続され、Perfect'OSは起動していますか？）", "Morceau → Kit": "Song → Kit",
    "Un morceau en stems et en kit de batterie": "曲をステムとドラムキットに",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "MP3（またはWAV、FLAC、Ogg、AIFF、M4A、10分まで）を送信してください。MPCが4つのステムに分離し、ドラムの各ヒットを16パッドのキットに切り分けてバンクとして保存します。",
    "Nouveau kit": "新しいキット", "Morceau": "曲", "Nom du kit": "キット名", "Meilleure qualité (environ 3 fois plus long)": "最高音質（約3倍の時間）", "Envoyer et créer le kit": "送信してキットを作成",
    "Arrêter": "停止", "Banque A : le kit": "バンクA: キット", "Clique un pad pour l'écouter.": "パッドをクリックして試聴。", "Banque B : les stems": "バンクB: ステム",
    "Télécharger le kit (.zip)": "キットをダウンロード (.zip)", "Un autre morceau": "別の曲", "Kits déjà créés": "作成済みのキット", "Actualiser": "更新", "Choisis un morceau.": "曲を選んでください。",
    "Envoi du morceau…": "曲を送信中…", "Lecture du morceau…": "曲を読み込み中…", "Séparation des stems": "ステムを分離中", "morceau": "区間", "Découpe du kit…": "キットを切り出し中…",
    "encore environ": "残り約", "restantes": "", "Kit prêt": "キット完成", "Arrêté.": "停止しました。", "Échec": "失敗",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "MPCで: サンプルブラウザ、Banksフォルダ、バンク",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "カードはパソコンが使用中です。先にMPCに戻してください。", "Aucun kit pour l'instant.": "キットはまだありません。", "zip": "zip",
    "Écouter": "再生", "Télécharger": "ダウンロード", "pad vide": "空のパッド", "Jouer dans Beat-Train": "Beat-Trainでプレイ", "Créer pour Beat-Train": "Beat-Train用に作成", "Supprimer": "削除",
    "Rien à supprimer.": "削除するものがありません。", "Supprimer définitivement de la carte SD :": "SDカードから完全に削除:", "Cette suppression ne peut pas être annulée.": "この操作は取り消せません。",
    "Partition Beat-Train…": "Beat-Trainの譜面…", "Clique un pad pour l'écouter et le recadrer.": "パッドをクリックして試聴・トリミング。", "Écouter la découpe": "切り出しを再生", "Enregistrer": "保存",
    "Fermer": "閉じる", "Ajuster": "全体表示", "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "ホイールか ＋ / − で拡大・縮小、線の横をドラッグで移動。",
    "Banques C à F": "バンクC〜F",
    "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "キットの配置はBeat-Trainと同じ: 1 スネア、2 ハイハット、3 タム、4 シンバル、5 キック、8 フロアタム。バンクC: 同じキットをMPC式に配置（キックは1と2）。バンクD、E、F: ベース、伴奏、ボーカルをテンポに合わせて1小節ごとに切った各16チョップ（ボーカルが空ならバンクなし）。",
    "Pad": "パッド", "Recherche du son dans la piste de batterie…": "ドラムのステムから音を検索中…",
    "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "緑の線（開始）と赤の線（終了）をドラッグして「保存」。",
    "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "ドラムのステムに音が見つかりません。音そのものの開始と終了だけトリミングできます。",
    "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "保存しました。新しい音を聴くには、MPCでバンクを読み込み直してください。"},
  ko: {"Séparer sur": "분리할 기기", "ce PC (rapide)": "이 PC (빠름)", "la MPC (plus lent, sans le PC)": "MPC (느림, PC 불필요)",
    "Chargement du modèle de séparation (78 Mo, une seule fois)…": "분리 모델 불러오는 중 (78 MB, 최초 1회)…", "Pas de modèle de séparation sur la carte": "카드에 분리 모델이 없습니다",
    "Préparation de la séparation…": "분리 준비 중…", "Séparation sur ce PC": "이 PC에서 분리 중", "Envoi des stems au MPC": "스템을 MPC로 보내는 중",
    "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "곡을 선택하세요(MP3, WAV, FLAC, Ogg, AIFF, M4A, 최대 10분). 이 PC가 4개의 스템으로 분리해 MPC로 보내면, MPC가 드럼 타격음을 16패드 킷으로 잘라 뱅크로 저장합니다.",
    "Conversion du morceau en WAV…": "곡을 WAV로 변환하는 중…",
    "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "이 브라우저에서 읽을 수 없는 파일입니다. MP3나 WAV로 변환하세요.",
    "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "MPC가 응답하지 않습니다 (USB로 연결되어 있고 Perfect'OS가 켜져 있나요?)", "Morceau → Kit": "Song → Kit",
    "Un morceau en stems et en kit de batterie": "곡을 스템과 드럼 킷으로",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "MP3(또는 WAV, FLAC, Ogg, AIFF, M4A, 최대 10분)를 보내세요. MPC가 4개의 스템으로 분리하고 드럼 타격음을 16패드 킷으로 잘라 뱅크로 저장합니다.",
    "Nouveau kit": "새 킷", "Morceau": "곡", "Nom du kit": "킷 이름", "Meilleure qualité (environ 3 fois plus long)": "최고 품질 (약 3배 더 걸림)",
    "Envoyer et créer le kit": "보내고 킷 만들기", "Arrêter": "정지", "Banque A : le kit": "뱅크 A: 킷", "Clique un pad pour l'écouter.": "패드를 클릭하면 들을 수 있습니다.",
    "Banque B : les stems": "뱅크 B: 스템", "Télécharger le kit (.zip)": "킷 다운로드 (.zip)", "Un autre morceau": "다른 곡", "Kits déjà créés": "만든 킷", "Actualiser": "새로 고침",
    "Choisis un morceau.": "곡을 선택하세요.", "Envoi du morceau…": "곡 보내는 중…", "Lecture du morceau…": "곡 읽는 중…", "Séparation des stems": "스템 분리 중", "morceau": "구간",
    "Découpe du kit…": "킷 자르는 중…", "encore environ": "약", "restantes": "남음", "Kit prêt": "킷 완성", "Arrêté.": "정지됨.", "Échec": "실패",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "MPC에서: 샘플 브라우저, Banks 폴더, 뱅크",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "카드를 컴퓨터에서 사용 중입니다. 먼저 MPC에서 다시 가져오세요.", "Aucun kit pour l'instant.": "아직 킷이 없습니다.",
    "zip": "zip", "Écouter": "재생", "Télécharger": "다운로드", "pad vide": "빈 패드", "Jouer dans Beat-Train": "Beat-Train에서 플레이", "Créer pour Beat-Train": "Beat-Train용으로 만들기",
    "Supprimer": "삭제", "Rien à supprimer.": "삭제할 항목이 없습니다.", "Supprimer définitivement de la carte SD :": "SD 카드에서 영구 삭제:",
    "Cette suppression ne peut pas être annulée.": "이 작업은 되돌릴 수 없습니다.", "Partition Beat-Train…": "Beat-Train 악보…",
    "Clique un pad pour l'écouter et le recadrer.": "패드를 클릭하면 듣고 다듬을 수 있습니다.", "Écouter la découpe": "자른 구간 재생", "Enregistrer": "저장", "Fermer": "닫기", "Ajuster": "화면에 맞춤",
    "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "휠이나 ＋ / − 로 확대/축소, 선 옆을 드래그하면 이동합니다.", "Banques C à F": "뱅크 C~F",
    "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "킷은 Beat-Train과 같은 배치입니다: 1 스네어, 2 하이햇, 3 탐, 4 심벌, 5 킥, 8 플로어 탐. 뱅크 C: 같은 킷을 MPC 방식으로 배치(킥은 1과 2). 뱅크 D, E, F: 베이스, 음악, 보컬을 템포에 맞춰 마디별로 자른 찹 16개씩(보컬이 비어 있으면 뱅크 없음).",
    "Pad": "패드", "Recherche du son dans la piste de batterie…": "드럼 스템에서 소리를 찾는 중…",
    "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "초록색 선(시작)과 빨간색 선(끝)을 드래그한 다음 저장하세요.",
    "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "드럼 스템에서 소리를 찾지 못했습니다. 소리 자체의 시작과 끝만 다듬을 수 있습니다.",
    "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "저장됨. 새 소리를 들으려면 MPC에서 뱅크를 다시 불러오세요."},
  nl: {"Séparer sur": "Scheiden op", "ce PC (rapide)": "deze pc (snel)", "la MPC (plus lent, sans le PC)": "de MPC (langzamer, zonder de pc)",
    "Chargement du modèle de séparation (78 Mo, une seule fois)…": "Scheidingsmodel laden (78 MB, eenmalig)…",
    "Pas de modèle de séparation sur la carte": "Geen scheidingsmodel op de kaart", "Préparation de la séparation…": "Scheiding voorbereiden…",
    "Séparation sur ce PC": "Scheiden op deze pc", "Envoi des stems au MPC": "Stems naar de MPC verzenden",
    "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Kies een nummer (MP3, WAV, FLAC, Ogg, AIFF, M4A, hooguit 10 min): deze pc scheidt het in 4 stems en stuurt ze naar de MPC, die de drumslagen in een kit van 16 pads knipt en als bank opslaat.",
    "Conversion du morceau en WAV…": "Nummer omzetten naar WAV…",
    "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "Deze browser kan dit bestand niet lezen: zet het om naar MP3 of WAV.",
    "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "de MPC reageert niet (aangesloten via USB, Perfect'OS aan?)", "Morceau → Kit": "Nummer → Kit",
    "Un morceau en stems et en kit de batterie": "Een nummer als stems en drumkit",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Stuur een MP3 (of WAV, FLAC, Ogg, AIFF, M4A, hooguit 10 min): de MPC scheidt het in 4 stems, knipt de drumslagen in een kit van 16 pads en slaat die op als bank.",
    "Nouveau kit": "Nieuwe kit", "Morceau": "Nummer", "Nom du kit": "Naam van de kit",
    "Meilleure qualité (environ 3 fois plus long)": "Beste kwaliteit (duurt ongeveer 3 keer zo lang)", "Envoyer et créer le kit": "Verzenden en kit maken",
    "Arrêter": "Stoppen", "Banque A : le kit": "Bank A: de kit", "Clique un pad pour l'écouter.": "Klik op een pad om hem te horen.",
    "Banque B : les stems": "Bank B: de stems", "Télécharger le kit (.zip)": "Kit downloaden (.zip)", "Un autre morceau": "Nog een nummer",
    "Kits déjà créés": "Eerder gemaakte kits", "Actualiser": "Vernieuwen", "Choisis un morceau.": "Kies een nummer.", "Envoi du morceau…": "Nummer verzenden…",
    "Lecture du morceau…": "Nummer lezen…", "Séparation des stems": "Stems scheiden", "morceau": "deel", "Découpe du kit…": "Kit knippen…",
    "encore environ": "nog ongeveer", "restantes": "", "Kit prêt": "Kit klaar", "Arrêté.": "Gestopt.", "Échec": "Mislukt",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "Op de MPC: samplebrowser, map Banks, bank",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "De kaart is uitgeleend aan de computer: haal ze eerst terug op de MPC.",
    "Aucun kit pour l'instant.": "Nog geen kits.", "zip": "zip", "Écouter": "Afspelen", "Télécharger": "Downloaden", "pad vide": "lege pad",
    "Jouer dans Beat-Train": "Spelen in Beat-Train", "Créer pour Beat-Train": "Maken voor Beat-Train", "Supprimer": "Verwijderen",
    "Rien à supprimer.": "Niets te verwijderen.", "Supprimer définitivement de la carte SD :": "Definitief van de SD-kaart verwijderen:",
    "Cette suppression ne peut pas être annulée.": "Dit kan niet ongedaan worden gemaakt.", "Partition Beat-Train…": "Beat-Train-partituur…",
    "Clique un pad pour l'écouter et le recadrer.": "Klik op een pad om hem te horen en bij te snijden.", "Écouter la découpe": "Fragment afspelen",
    "Enregistrer": "Opslaan", "Fermer": "Sluiten", "Ajuster": "Passend maken",
    "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "Wiel of ＋ / − om te zoomen, sleep naast de lijnen om te verschuiven.",
    "Banques C à F": "Banken C tot en met F",
    "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "De kit is ingedeeld zoals in Beat-Train: 1 snare, 2 hi-hat, 3 tom, 4 bekken, 5 kick, 8 floortom. Bank C: dezelfde kit in de volgorde van de MPC (kicks op 1 en 2). Banken D, E en F: 16 chops van de bas, de muziek en de zang, maat voor maat op het tempo (lege zang krijgt geen bank).",
    "Pad": "Pad", "Recherche du son dans la piste de batterie…": "Geluid zoeken in de drumstem…",
    "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "Sleep de groene lijn (begin) en de rode lijn (einde), dan Opslaan.",
    "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "Geluid niet gevonden in de drumstem: alleen het begin en einde van het geluid zelf kunnen worden bijgesneden.",
    "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "Opgeslagen. Laad de bank op de MPC opnieuw om het nieuwe geluid te horen."},
  ru: {"Séparer sur": "Разделять на", "ce PC (rapide)": "этом ПК (быстро)", "la MPC (plus lent, sans le PC)": "MPC (медленнее, без ПК)",
    "Chargement du modèle de séparation (78 Mo, une seule fois)…": "Загрузка модели разделения (78 МБ, один раз)…",
    "Pas de modèle de séparation sur la carte": "На карте нет модели разделения", "Préparation de la séparation…": "Подготовка к разделению…",
    "Séparation sur ce PC": "Разделение на этом ПК", "Envoi des stems au MPC": "Отправка стемов на MPC",
    "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Выберите трек (MP3, WAV, FLAC, Ogg, AIFF, M4A, не длиннее 10 мин): этот ПК разделит его на 4 стема и отправит их на MPC, а он нарежет удары барабанов в кит из 16 пэдов и сохранит его как банк.",
    "Conversion du morceau en WAV…": "Преобразование трека в WAV…",
    "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "Этот браузер не может прочитать файл: преобразуйте его в MP3 или WAV.",
    "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "MPC не отвечает (подключён по USB, Perfect'OS включён?)", "Morceau → Kit": "Трек → Кит",
    "Un morceau en stems et en kit de batterie": "Трек в виде стемов и барабанного кита",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Отправьте MP3 (или WAV, FLAC, Ogg, AIFF, M4A, не длиннее 10 мин): MPC разделит его на 4 стема, нарежет удары барабанов в кит из 16 пэдов и сохранит его как банк.",
    "Nouveau kit": "Новый кит", "Morceau": "Трек", "Nom du kit": "Название кита",
    "Meilleure qualité (environ 3 fois plus long)": "Лучшее качество (примерно в 3 раза дольше)", "Envoyer et créer le kit": "Отправить и создать кит",
    "Arrêter": "Остановить", "Banque A : le kit": "Банк A: кит", "Clique un pad pour l'écouter.": "Нажмите на пэд, чтобы его услышать.",
    "Banque B : les stems": "Банк B: стемы", "Télécharger le kit (.zip)": "Скачать кит (.zip)", "Un autre morceau": "Другой трек",
    "Kits déjà créés": "Созданные ранее киты", "Actualiser": "Обновить", "Choisis un morceau.": "Выберите трек.", "Envoi du morceau…": "Отправка трека…",
    "Lecture du morceau…": "Чтение трека…", "Séparation des stems": "Разделение на стемы", "morceau": "часть", "Découpe du kit…": "Нарезка кита…",
    "encore environ": "осталось примерно", "restantes": "", "Kit prêt": "Кит готов", "Arrêté.": "Остановлено.", "Échec": "Ошибка",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "На MPC: браузер сэмплов, папка Banks, банк",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "Карта передана компьютеру: сначала верните её в MPC.",
    "Aucun kit pour l'instant.": "Китов пока нет.", "zip": "zip", "Écouter": "Прослушать", "Télécharger": "Скачать", "pad vide": "пустой пэд",
    "Jouer dans Beat-Train": "Играть в Beat-Train", "Créer pour Beat-Train": "Создать для Beat-Train", "Supprimer": "Удалить", "Rien à supprimer.": "Удалять нечего.",
    "Supprimer définitivement de la carte SD :": "Удалить с SD-карты навсегда:", "Cette suppression ne peut pas être annulée.": "Это действие нельзя отменить.",
    "Partition Beat-Train…": "Партитура Beat-Train…", "Clique un pad pour l'écouter et le recadrer.": "Нажмите на пэд, чтобы услышать его и подрезать.",
    "Écouter la découpe": "Прослушать фрагмент", "Enregistrer": "Сохранить", "Fermer": "Закрыть", "Ajuster": "Подогнать",
    "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "Колесо или ＋ / − для масштаба, тяните рядом с линиями для перемещения.",
    "Banques C à F": "Банки C–F",
    "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "Кит разложен как в Beat-Train: 1 малый барабан, 2 хай-хэт, 3 том, 4 тарелка, 5 бочка, 8 напольный том. Банк C: тот же кит в порядке MPC (бочки на 1 и 2). Банки D, E и F: по 16 чопов баса, музыки и вокала, такт за тактом в темпе (для пустого вокала банка нет).",
    "Pad": "Пэд", "Recherche du son dans la piste de batterie…": "Поиск звука в стеме барабанов…",
    "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "Перетащите зелёную линию (начало) и красную (конец), затем «Сохранить».",
    "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "Звук не найден в стеме барабанов: подрезать можно только начало и конец самого звука.",
    "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "Сохранено. Загрузите банк на MPC заново, чтобы услышать новый звук."},
  uk: {"Séparer sur": "Розділяти на", "ce PC (rapide)": "цьому ПК (швидко)", "la MPC (plus lent, sans le PC)": "MPC (повільніше, без ПК)",
    "Chargement du modèle de séparation (78 Mo, une seule fois)…": "Завантаження моделі розділення (78 МБ, один раз)…",
    "Pas de modèle de séparation sur la carte": "На карті немає моделі розділення", "Préparation de la séparation…": "Підготовка до розділення…",
    "Séparation sur ce PC": "Розділення на цьому ПК", "Envoi des stems au MPC": "Надсилання стемів на MPC",
    "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Виберіть трек (MP3, WAV, FLAC, Ogg, AIFF, M4A, не довше 10 хв): цей ПК розділить його на 4 стеми й надішле їх на MPC, а він наріже удари барабанів у кіт із 16 педів і збереже його як банк.",
    "Conversion du morceau en WAV…": "Перетворення треку на WAV…",
    "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "Цей браузер не може прочитати файл: перетворіть його на MP3 або WAV.",
    "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "MPC не відповідає (під’єднано через USB, Perfect'OS увімкнено?)", "Morceau → Kit": "Трек → Кіт",
    "Un morceau en stems et en kit de batterie": "Трек у вигляді стемів і барабанного кіта",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Надішліть MP3 (або WAV, FLAC, Ogg, AIFF, M4A, не довше 10 хв): MPC розділить його на 4 стеми, наріже удари барабанів у кіт із 16 педів і збереже його як банк.",
    "Nouveau kit": "Новий кіт", "Morceau": "Трек", "Nom du kit": "Назва кіта",
    "Meilleure qualité (environ 3 fois plus long)": "Найкраща якість (приблизно в 3 рази довше)", "Envoyer et créer le kit": "Надіслати й створити кіт",
    "Arrêter": "Зупинити", "Banque A : le kit": "Банк A: кіт", "Clique un pad pour l'écouter.": "Натисніть на пед, щоб його почути.",
    "Banque B : les stems": "Банк B: стеми", "Télécharger le kit (.zip)": "Завантажити кіт (.zip)", "Un autre morceau": "Інший трек",
    "Kits déjà créés": "Створені раніше кіти", "Actualiser": "Оновити", "Choisis un morceau.": "Виберіть трек.", "Envoi du morceau…": "Надсилання треку…",
    "Lecture du morceau…": "Читання треку…", "Séparation des stems": "Розділення на стеми", "morceau": "частина", "Découpe du kit…": "Нарізання кіта…",
    "encore environ": "залишилося приблизно", "restantes": "", "Kit prêt": "Кіт готовий", "Arrêté.": "Зупинено.", "Échec": "Помилка",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "На MPC: браузер семплів, папка Banks, банк",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "Карту передано комп’ютеру: спершу поверніть її в MPC.",
    "Aucun kit pour l'instant.": "Кітів поки немає.", "zip": "zip", "Écouter": "Прослухати", "Télécharger": "Завантажити", "pad vide": "порожній пед",
    "Jouer dans Beat-Train": "Грати в Beat-Train", "Créer pour Beat-Train": "Створити для Beat-Train", "Supprimer": "Видалити",
    "Rien à supprimer.": "Немає чого видаляти.", "Supprimer définitivement de la carte SD :": "Видалити з SD-карти назавжди:",
    "Cette suppression ne peut pas être annulée.": "Цю дію не можна скасувати.", "Partition Beat-Train…": "Партитура Beat-Train…",
    "Clique un pad pour l'écouter et le recadrer.": "Натисніть на пед, щоб почути його й підрізати.", "Écouter la découpe": "Прослухати фрагмент",
    "Enregistrer": "Зберегти", "Fermer": "Закрити", "Ajuster": "Припасувати",
    "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "Коліщатко або ＋ / − для масштабу, тягніть поруч із лініями для переміщення.",
    "Banques C à F": "Банки C–F",
    "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "Кіт розкладено як у Beat-Train: 1 малий барабан, 2 хай-хет, 3 том, 4 тарілка, 5 бас-барабан, 8 підлоговий том. Банк C: той самий кіт у порядку MPC (бас-барабани на 1 і 2). Банки D, E і F: по 16 чопів баса, музики та вокалу, такт за тактом у темпі (для порожнього вокалу банку немає).",
    "Pad": "Пед", "Recherche du son dans la piste de batterie…": "Пошук звуку в стемі барабанів…",
    "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "Перетягніть зелену лінію (початок) і червону (кінець), потім «Зберегти».",
    "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "Звук не знайдено в стемі барабанів: підрізати можна лише початок і кінець самого звуку.",
    "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "Збережено. Завантажте банк на MPC знову, щоб почути новий звук."},
  pt: {"Séparer sur": "Separar em", "ce PC (rapide)": "este PC (rápido)", "la MPC (plus lent, sans le PC)": "na MPC (mais lento, sem o PC)",
    "Chargement du modèle de séparation (78 Mo, une seule fois)…": "A carregar o modelo de separação (78 MB, uma só vez)…",
    "Pas de modèle de séparation sur la carte": "Não há modelo de separação no cartão", "Préparation de la séparation…": "A preparar a separação…",
    "Séparation sur ce PC": "Separação neste PC", "Envoi des stems au MPC": "A enviar os stems para a MPC",
    "Choisis un morceau (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : ce PC le sépare en 4 stems et les envoie à la MPC, qui découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Escolhe uma música (MP3, WAV, FLAC, Ogg, AIFF, M4A, 10 min no máximo): este PC separa-a em 4 stems e envia-os para a MPC, que corta as batidas da bateria num kit de 16 pads e o guarda como banco.",
    "Conversion du morceau en WAV…": "A converter a música para WAV…",
    "Ce navigateur ne sait pas lire ce fichier : convertis-le en MP3 ou WAV.": "Este navegador não consegue ler este ficheiro: converte-o para MP3 ou WAV.",
    "le MPC ne répond pas (relié en USB, Perfect'OS allumé ?)": "a MPC não responde (ligada por USB, Perfect'OS ligado?)", "Morceau → Kit": "Música → Kit",
    "Un morceau en stems et en kit de batterie": "Uma música em stems e num kit de bateria",
    "Envoie un MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min au plus) : la MPC le sépare en 4 stems, découpe les coups de batterie en un kit de 16 pads et le sauvegarde comme banque.": "Envia um MP3 (ou WAV, FLAC, Ogg, AIFF, M4A, 10 min no máximo): a MPC separa-o em 4 stems, corta as batidas da bateria num kit de 16 pads e guarda-o como banco.",
    "Nouveau kit": "Novo kit", "Morceau": "Música", "Nom du kit": "Nome do kit",
    "Meilleure qualité (environ 3 fois plus long)": "Melhor qualidade (cerca de 3 vezes mais demorado)", "Envoyer et créer le kit": "Enviar e criar o kit",
    "Arrêter": "Parar", "Banque A : le kit": "Banco A: o kit", "Clique un pad pour l'écouter.": "Clica num pad para o ouvir.", "Banque B : les stems": "Banco B: os stems",
    "Télécharger le kit (.zip)": "Transferir o kit (.zip)", "Un autre morceau": "Outra música", "Kits déjà créés": "Kits já criados", "Actualiser": "Atualizar",
    "Choisis un morceau.": "Escolhe uma música.", "Envoi du morceau…": "A enviar a música…", "Lecture du morceau…": "A ler a música…",
    "Séparation des stems": "Separação dos stems", "morceau": "parte", "Découpe du kit…": "A cortar o kit…", "encore environ": "faltam cerca de", "restantes": "",
    "Kit prêt": "Kit pronto", "Arrêté.": "Parado.", "Échec": "Falhou",
    "Sur la MPC : navigateur de samples, dossier Banks, banque": "Na MPC: navegador de samples, pasta Banks, banco",
    "La carte est prêtée à l'ordinateur : reprends-la sur la MPC d'abord.": "O cartão está emprestado ao computador: recupera-o primeiro na MPC.",
    "Aucun kit pour l'instant.": "Ainda não há kits.", "zip": "zip", "Écouter": "Ouvir", "Télécharger": "Transferir", "pad vide": "pad vazio",
    "Jouer dans Beat-Train": "Tocar no Beat-Train", "Créer pour Beat-Train": "Criar para o Beat-Train", "Supprimer": "Eliminar",
    "Rien à supprimer.": "Nada para eliminar.", "Supprimer définitivement de la carte SD :": "Eliminar definitivamente do cartão SD:",
    "Cette suppression ne peut pas être annulée.": "Esta eliminação não pode ser anulada.", "Partition Beat-Train…": "Partitura Beat-Train…",
    "Clique un pad pour l'écouter et le recadrer.": "Clica num pad para o ouvir e o recortar.", "Écouter la découpe": "Ouvir o corte", "Enregistrer": "Guardar",
    "Fermer": "Fechar", "Ajuster": "Ajustar",
    "Molette ou ＋ / − pour zoomer, glisse à côté des traits pour te déplacer.": "Roda ou ＋ / − para ampliar, arrasta ao lado das linhas para te deslocares.",
    "Banques C à F": "Bancos C a F",
    "Le kit est rangé comme Beat-Train : 1 caisse claire, 2 charleston, 3 tom, 4 cymbale, 5 grosse caisse, 8 tom basse. Banque C : le même kit rangé façon MPC (grosses caisses sur 1 et 2). Banques D, E et F : 16 chops de la basse, de la musique et des voix, mesure par mesure sur le tempo (une voix vide n'a pas de banque).": "O kit está disposto como no Beat-Train: 1 tarola, 2 prato de choque, 3 timbalão, 4 prato, 5 bombo, 8 timbalão de chão. Banco C: o mesmo kit na ordem da MPC (bombos no 1 e no 2). Bancos D, E e F: 16 chops do baixo, da música e das vozes, compasso a compasso no tempo (uma voz vazia não tem banco).",
    "Pad": "Pad", "Recherche du son dans la piste de batterie…": "A procurar o som na pista de bateria…",
    "Glisse le trait vert (début) et le trait rouge (fin), puis Enregistrer.": "Arrasta a linha verde (início) e a linha vermelha (fim), depois Guardar.",
    "Son introuvable dans la piste de batterie : seuls le début et la fin du son lui-même se recadrent.": "Som não encontrado na pista de bateria: só o início e o fim do próprio som podem ser recortados.",
    "Enregistré. Sur la MPC, recharge la banque pour entendre le nouveau son.": "Guardado. Na MPC, volta a carregar o banco para ouvir o novo som."},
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
    pl: {"Charger sur la MPC": "Wczytaj do MPC", "Le projet en cours a des changements non enregistrés :": "Bieżący projekt ma niezapisane zmiany:",
      "Enregistrer puis charger": "Zapisz i wczytaj", "Charger sans enregistrer": "Wczytaj bez zapisywania", "Annuler": "Anuluj",
      "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "Na MPC otworzy się nowy projekt z tym kitem na ścieżce 1.",
      "Chargé sur la MPC : nouveau projet": "Wczytano do MPC: nowy projekt", "sans nom": "bez nazwy"},
    zh: {"Charger sur la MPC": "加载到 MPC", "Le projet en cours a des changements non enregistrés :": "当前工程有未保存的更改：", "Enregistrer puis charger": "保存后加载",
      "Charger sans enregistrer": "不保存直接加载", "Annuler": "取消", "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "MPC 上会打开一个新工程，该鼓组位于轨道 1。",
      "Chargé sur la MPC : nouveau projet": "已加载到 MPC：新工程", "sans nom": "未命名"},
    ja: {"Charger sur la MPC": "MPCに読み込む", "Le projet en cours a des changements non enregistrés :": "現在のプロジェクトに未保存の変更があります:", "Enregistrer puis charger": "保存してから読み込む",
      "Charger sans enregistrer": "保存せずに読み込む", "Annuler": "キャンセル", "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "MPCで新しいプロジェクトが開き、トラック1にこのキットが入ります。",
      "Chargé sur la MPC : nouveau projet": "MPCに読み込みました: 新しいプロジェクト", "sans nom": "名称未設定"},
    ko: {"Charger sur la MPC": "MPC에 불러오기", "Le projet en cours a des changements non enregistrés :": "현재 프로젝트에 저장되지 않은 변경 사항이 있습니다:",
      "Enregistrer puis charger": "저장 후 불러오기", "Charger sans enregistrer": "저장하지 않고 불러오기", "Annuler": "취소",
      "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "MPC에서 새 프로젝트가 열리고 트랙 1에 이 킷이 들어갑니다.", "Chargé sur la MPC : nouveau projet": "MPC에 불러옴: 새 프로젝트",
      "sans nom": "제목 없음"},
    nl: {"Charger sur la MPC": "Op de MPC laden", "Le projet en cours a des changements non enregistrés :": "Het huidige project heeft niet-opgeslagen wijzigingen:",
      "Enregistrer puis charger": "Opslaan en dan laden", "Charger sans enregistrer": "Laden zonder opslaan", "Annuler": "Annuleren",
      "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "Op de MPC opent een nieuw project met deze kit op track 1.",
      "Chargé sur la MPC : nouveau projet": "Op de MPC geladen: nieuw project", "sans nom": "naamloos"},
    ru: {"Charger sur la MPC": "Загрузить на MPC", "Le projet en cours a des changements non enregistrés :": "В текущем проекте есть несохранённые изменения:",
      "Enregistrer puis charger": "Сохранить и загрузить", "Charger sans enregistrer": "Загрузить без сохранения", "Annuler": "Отмена",
      "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "На MPC откроется новый проект с этим китом на дорожке 1.",
      "Chargé sur la MPC : nouveau projet": "Загружено на MPC: новый проект", "sans nom": "без названия"},
    uk: {"Charger sur la MPC": "Завантажити на MPC", "Le projet en cours a des changements non enregistrés :": "У поточному проєкті є незбережені зміни:",
      "Enregistrer puis charger": "Зберегти й завантажити", "Charger sans enregistrer": "Завантажити без збереження", "Annuler": "Скасувати",
      "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "На MPC відкриється новий проєкт із цим кітом на доріжці 1.",
      "Chargé sur la MPC : nouveau projet": "Завантажено на MPC: новий проєкт", "sans nom": "без назви"},
    pt: {"Charger sur la MPC": "Carregar na MPC", "Le projet en cours a des changements non enregistrés :": "O projeto atual tem alterações não guardadas:",
      "Enregistrer puis charger": "Guardar e carregar", "Charger sans enregistrer": "Carregar sem guardar", "Annuler": "Cancelar",
      "Un nouveau projet s'ouvre sur la MPC avec ce kit sur la piste 1.": "Abre-se um novo projeto na MPC com este kit na pista 1.",
      "Chargé sur la MPC : nouveau projet": "Carregado na MPC: novo projeto", "sans nom": "sem nome"},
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
