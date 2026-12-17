// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Kerem Kilic (Ellic Studio)
// Melodee's web page: the link to the MPC in the header on every page, the
// device page's update and plug-in uploads, and the docs' side lists.
"use strict";
// Perfect'OS: the page in French (/) or English (/en): its own words follow <html lang>, the list of flags switches,
// and the choice is kept in this browser.
const LANGUAGE = document.documentElement.lang || "fr";
const LANGUAGES = ["fr", "en", "de", "it", "es", "pl", "zh", "ja", "ko", "nl", "ru", "uk", "pt"];
const TR = {"en": {"Afficher le menu": "Show the menu", "Réduire le menu": "Hide the menu", "Non connecté": "Not connected", "Redémarrage": "Restarting", "Aucune": "None", "Pas de carte SD dans le MPC": "No SD card in the MPC", "Dépose ici ou choisis": "Drop here or choose", "Le MPC ne répond plus": "The MPC stopped answering", "Échec": "Failed", "Appuie sur INSTALL sur le MPC pour passer à ": "Press INSTALL on the MPC to update to ", "Mis à jour : ": "Updated to ", "La mise à jour a échoué": "Update failed", "Installé : ": "Installed ", "Aucun pour l'instant": "None yet", "Pas de carte SD": "No SD card", "Supprimer": "Delete", "Supprimer ": "Delete ", "Supprimé : ": "Deleted ", "Impossible d'ouvrir ce dossier": "Cannot open this folder", "Vide. Dépose des fichiers ici.": "Empty. Drop files here.", "Vide": "Empty", "Carte SD": "SD card", "Écouter": "Play", "Télécharger": "Download", "Nom du nouveau dossier": "New folder name", "Envoi…": "Sending…", "Sauvegarde du projet…": "Saving the project…", "Vérification de la mise à jour…": "Checking the update…", "Copie sur la carte…": "Copying to the card…", "Redémarrage…": "Restarting…", " sur ": " of ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "Unzip the .zip here? (Cancel: send it as it is)", "envoyés": "uploaded", "Pas un .zip lisible": "Not a readable .zip", "Compression non prise en charge": "Compression not supported", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "Install the expansion here? (Cancel: send the .xpn as it is)", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "Too big for the page (over 4 GB): send it as it is", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "Protected expansion: it goes as it is; install it from the MPC (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "The card is lent to the computer (SD card access). Eject it on the computer: it comes back to the MPC by itself."}, "de": {"Afficher le menu": "Menü zeigen", "Réduire le menu": "Menü ausblenden", "Non connecté": "Nicht verbunden", "Redémarrage": "Neustart", "Aucune": "Keine", "Pas de carte SD dans le MPC": "Keine SD-Karte im MPC", "Dépose ici ou choisis": "Hier ablegen oder auswählen", "Le MPC ne répond plus": "Der MPC antwortet nicht mehr", "Échec": "Fehlgeschlagen", "Appuie sur INSTALL sur le MPC pour passer à ": "Drück INSTALL auf dem MPC für ", "Mis à jour : ": "Aktualisiert: ", "La mise à jour a échoué": "Aktualisierung fehlgeschlagen", "Installé : ": "Installiert: ", "Aucun pour l'instant": "Noch keine", "Pas de carte SD": "Keine SD-Karte", "Supprimer": "Löschen", "Supprimer ": "Löschen: ", "Supprimé : ": "Gelöscht: ", "Impossible d'ouvrir ce dossier": "Dieser Ordner lässt sich nicht öffnen", "Vide. Dépose des fichiers ici.": "Leer. Leg hier Dateien ab.", "Vide": "Leer", "Carte SD": "SD-Karte", "Écouter": "Anhören", "Télécharger": "Herunterladen", "Nom du nouveau dossier": "Name des neuen Ordners", "Envoi…": "Senden…", "Sauvegarde du projet…": "Projekt wird gesichert…", "Vérification de la mise à jour…": "Aktualisierung wird geprüft…", "Copie sur la carte…": "Kopieren auf die Karte…", "Redémarrage…": "Neustart…", " sur ": " von ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "Die .zip hier entpacken? (Abbrechen: so senden, wie sie ist)", "envoyés": "hochgeladen", "Pas un .zip lisible": "Keine lesbare .zip", "Compression non prise en charge": "Komprimierung nicht unterstützt", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "Die Erweiterung hier installieren? (Abbrechen: die .xpn so senden)", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "Zu groß für die Seite (über 4 GB): so senden", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "Geschützte Erweiterung: Sie wird so gesendet; installiere sie am MPC (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "Die Karte ist an den Computer verliehen (SD card access). Wirf sie am Computer aus: Sie kehrt von selbst zum MPC zurück."}, "it": {"Afficher le menu": "Mostra il menu", "Réduire le menu": "Nascondi il menu", "Non connecté": "Non connesso", "Redémarrage": "Riavvio", "Aucune": "Nessuna", "Pas de carte SD dans le MPC": "Nessuna scheda SD nell'MPC", "Dépose ici ou choisis": "Trascina qui o scegli", "Le MPC ne répond plus": "L'MPC non risponde più", "Échec": "Non riuscito", "Appuie sur INSTALL sur le MPC pour passer à ": "Premi INSTALL sull'MPC per passare a ", "Mis à jour : ": "Aggiornato: ", "La mise à jour a échoué": "Aggiornamento non riuscito", "Installé : ": "Installato: ", "Aucun pour l'instant": "Nessuno per ora", "Pas de carte SD": "Nessuna scheda SD", "Supprimer": "Elimina", "Supprimer ": "Elimina ", "Supprimé : ": "Eliminato: ", "Impossible d'ouvrir ce dossier": "Impossibile aprire questa cartella", "Vide. Dépose des fichiers ici.": "Vuota. Trascina qui i file.", "Vide": "Vuota", "Carte SD": "Scheda SD", "Écouter": "Ascolta", "Télécharger": "Scarica", "Nom du nouveau dossier": "Nome della nuova cartella", "Envoi…": "Invio…", "Sauvegarde du projet…": "Salvataggio del progetto…", "Vérification de la mise à jour…": "Verifica dell'aggiornamento…", "Copie sur la carte…": "Copia sulla scheda…", "Redémarrage…": "Riavvio…", " sur ": " di ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "Decomprimere lo .zip qui? (Annulla: invialo così com'è)", "envoyés": "inviati", "Pas un .zip lisible": "Non è uno .zip leggibile", "Compression non prise en charge": "Compressione non supportata", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "Installare l'espansione qui? (Annulla: invia lo .xpn così com'è)", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "Troppo grande per la pagina (oltre 4 GB): invialo così com'è", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "Espansione protetta: viene inviata così com'è; installala dall'MPC (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "La scheda è prestata al computer (SD card access). Espellila dal computer: torna da sola all'MPC."}, "es": {"Afficher le menu": "Mostrar el menú", "Réduire le menu": "Ocultar el menú", "Non connecté": "No conectado", "Redémarrage": "Reiniciando", "Aucune": "Ninguna", "Pas de carte SD dans le MPC": "No hay tarjeta SD en el MPC", "Dépose ici ou choisis": "Suelta aquí o elige", "Le MPC ne répond plus": "El MPC ya no responde", "Échec": "Error", "Appuie sur INSTALL sur le MPC pour passer à ": "Pulsa INSTALL en el MPC para pasar a ", "Mis à jour : ": "Actualizado: ", "La mise à jour a échoué": "La actualización ha fallado", "Installé : ": "Instalado: ", "Aucun pour l'instant": "Ninguno por ahora", "Pas de carte SD": "No hay tarjeta SD", "Supprimer": "Eliminar", "Supprimer ": "Eliminar ", "Supprimé : ": "Eliminado: ", "Impossible d'ouvrir ce dossier": "No se puede abrir esta carpeta", "Vide. Dépose des fichiers ici.": "Vacía. Suelta archivos aquí.", "Vide": "Vacía", "Carte SD": "Tarjeta SD", "Écouter": "Escuchar", "Télécharger": "Descargar", "Nom du nouveau dossier": "Nombre de la carpeta nueva", "Envoi…": "Enviando…", "Sauvegarde du projet…": "Guardando el proyecto…", "Vérification de la mise à jour…": "Comprobando la actualización…", "Copie sur la carte…": "Copiando en la tarjeta…", "Redémarrage…": "Reiniciando…", " sur ": " de ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "¿Descomprimir el .zip aquí? (Cancelar: enviarlo tal cual)", "envoyés": "enviados", "Pas un .zip lisible": "No es un .zip legible", "Compression non prise en charge": "Compresión no compatible", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "¿Instalar la expansión aquí? (Cancelar: enviar el .xpn tal cual)", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "Demasiado grande para la página (más de 4 GB): envíalo tal cual", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "Expansión protegida: se envía tal cual; instálala desde el MPC (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "La tarjeta está prestada al ordenador (SD card access). Expúlsala en el ordenador: vuelve sola al MPC."}, "pl": {"Afficher le menu": "Pokaż menu", "Réduire le menu": "Ukryj menu", "Non connecté": "Brak połączenia", "Redémarrage": "Ponowne uruchamianie", "Aucune": "Brak", "Pas de carte SD dans le MPC": "Brak karty SD w MPC", "Dépose ici ou choisis": "Upuść tutaj lub wybierz", "Le MPC ne répond plus": "MPC przestało odpowiadać", "Échec": "Błąd", "Appuie sur INSTALL sur le MPC pour passer à ": "Naciśnij INSTALL na MPC, aby zaktualizować do wersji ", "Mis à jour : ": "Zaktualizowano do wersji ", "La mise à jour a échoué": "Aktualizacja nie powiodła się", "Installé : ": "Zainstalowano: ", "Aucun pour l'instant": "Na razie brak", "Pas de carte SD": "Brak karty SD", "Supprimer": "Usuń", "Supprimer ": "Usuń ", "Supprimé : ": "Usunięto: ", "Impossible d'ouvrir ce dossier": "Nie można otworzyć tego folderu", "Vide. Dépose des fichiers ici.": "Pusto. Upuść pliki tutaj.", "Vide": "Pusto", "Carte SD": "Karta SD", "Écouter": "Odtwórz", "Télécharger": "Pobierz", "Nom du nouveau dossier": "Nazwa nowego folderu", "Envoi…": "Wysyłanie…", "Sauvegarde du projet…": "Zapisywanie projektu…", "Vérification de la mise à jour…": "Sprawdzanie aktualizacji…", "Copie sur la carte…": "Kopiowanie na kartę…", "Redémarrage…": "Ponowne uruchamianie…", " sur ": " z ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "Rozpakować plik .zip tutaj? (Anuluj: wyślij bez zmian)", "envoyés": "– wysłano", "Pas un .zip lisible": "Nie można odczytać pliku .zip", "Compression non prise en charge": "Nieobsługiwana kompresja", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "Zainstalować rozszerzenie tutaj? (Anuluj: wyślij plik .xpn bez zmian)", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "Plik jest za duży dla tej strony (ponad 4 GB): wyślij go bez zmian", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "Chronione rozszerzenie: zostanie wysłane bez zmian, zainstaluj je z MPC (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "Karta jest udostępniona komputerowi (SD card access). Wysuń ją na komputerze, a sama wróci do MPC."}, "zh": {"Afficher le menu": "显示菜单", "Réduire le menu": "隐藏菜单", "Non connecté": "未连接", "Redémarrage": "正在重启", "Aucune": "无", "Pas de carte SD dans le MPC": "MPC 中没有 SD 卡", "Dépose ici ou choisis": "拖放到此处或选择文件", "Le MPC ne répond plus": "MPC 已停止响应", "Échec": "失败", "Appuie sur INSTALL sur le MPC pour passer à ": "请在 MPC 上按 INSTALL，更新到 ", "Mis à jour : ": "已更新到 ", "La mise à jour a échoué": "更新失败", "Installé : ": "已安装：", "Aucun pour l'instant": "暂无", "Pas de carte SD": "没有 SD 卡", "Supprimer": "删除", "Supprimer ": "删除 ", "Supprimé : ": "已删除：", "Impossible d'ouvrir ce dossier": "无法打开此文件夹", "Vide. Dépose des fichiers ici.": "空文件夹。将文件拖放到此处。", "Vide": "空", "Carte SD": "SD 卡", "Écouter": "播放", "Télécharger": "下载", "Nom du nouveau dossier": "新文件夹名称", "Envoi…": "正在发送…", "Sauvegarde du projet…": "正在保存工程…", "Vérification de la mise à jour…": "正在检查更新…", "Copie sur la carte…": "正在复制到卡…", "Redémarrage…": "正在重启…", " sur ": " / ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "在此处解压 .zip？（取消：原样发送）", "envoyés": "个已上传", "Pas un .zip lisible": "无法读取该 .zip 文件", "Compression non prise en charge": "不支持的压缩方式", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "在此处安装扩展包？（取消：原样发送 .xpn）", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "文件对本页面来说太大（超过 4 GB）：请原样发送", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "受保护的扩展包：将原样发送，请在 MPC 上安装 (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "SD 卡正由电脑使用 (SD card access)。在电脑上弹出后，它会自动回到 MPC。"}, "ja": {"Afficher le menu": "メニューを表示", "Réduire le menu": "メニューを隠す", "Non connecté": "未接続", "Redémarrage": "再起動中", "Aucune": "なし", "Pas de carte SD dans le MPC": "MPCにSDカードがありません", "Dépose ici ou choisis": "ここにドロップするか選択", "Le MPC ne répond plus": "MPCが応答しなくなりました", "Échec": "失敗", "Appuie sur INSTALL sur le MPC pour passer à ": "MPCのINSTALLを押すと更新します: ", "Mis à jour : ": "更新しました: ", "La mise à jour a échoué": "更新に失敗しました", "Installé : ": "インストールしました: ", "Aucun pour l'instant": "まだありません", "Pas de carte SD": "SDカードがありません", "Supprimer": "削除", "Supprimer ": "削除: ", "Supprimé : ": "削除しました: ", "Impossible d'ouvrir ce dossier": "このフォルダを開けません", "Vide. Dépose des fichiers ici.": "空のフォルダです。ここにファイルをドロップしてください。", "Vide": "空", "Carte SD": "SDカード", "Écouter": "再生", "Télécharger": "ダウンロード", "Nom du nouveau dossier": "新しいフォルダの名前", "Envoi…": "送信中…", "Sauvegarde du projet…": "プロジェクトを保存中…", "Vérification de la mise à jour…": "アップデートを確認中…", "Copie sur la carte…": "カードにコピー中…", "Redémarrage…": "再起動中…", " sur ": " / ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "ここで.zipを展開しますか？（キャンセル: そのまま送信）", "envoyés": "件アップロードしました", "Pas un .zip lisible": ".zipを読み込めません", "Compression non prise en charge": "対応していない圧縮形式です", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "ここにエクスパンションをインストールしますか？（キャンセル: .xpnをそのまま送信）", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "このページで扱うには大きすぎます（4 GB超）。そのまま送信してください", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "保護されたエクスパンション: そのまま送信します。MPCからインストールしてください (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "カードはパソコンが使用中です (SD card access)。パソコン側で取り出すと、自動的にMPCに戻ります。"}, "ko": {"Afficher le menu": "메뉴 표시", "Réduire le menu": "메뉴 숨기기", "Non connecté": "연결 안 됨", "Redémarrage": "다시 시작하는 중", "Aucune": "없음", "Pas de carte SD dans le MPC": "MPC에 SD 카드가 없습니다", "Dépose ici ou choisis": "여기에 놓거나 선택하세요", "Le MPC ne répond plus": "MPC가 더 이상 응답하지 않습니다", "Échec": "실패", "Appuie sur INSTALL sur le MPC pour passer à ": "MPC에서 INSTALL을 누르면 업데이트됩니다: ", "Mis à jour : ": "업데이트됨: ", "La mise à jour a échoué": "업데이트하지 못했습니다", "Installé : ": "설치됨: ", "Aucun pour l'instant": "아직 없음", "Pas de carte SD": "SD 카드 없음", "Supprimer": "삭제", "Supprimer ": "삭제: ", "Supprimé : ": "삭제됨: ", "Impossible d'ouvrir ce dossier": "이 폴더를 열 수 없습니다", "Vide. Dépose des fichiers ici.": "비어 있습니다. 여기에 파일을 놓으세요.", "Vide": "비어 있음", "Carte SD": "SD 카드", "Écouter": "재생", "Télécharger": "다운로드", "Nom du nouveau dossier": "새 폴더 이름", "Envoi…": "보내는 중…", "Sauvegarde du projet…": "프로젝트 저장 중…", "Vérification de la mise à jour…": "업데이트 확인 중…", "Copie sur la carte…": "카드에 복사 중…", "Redémarrage…": "다시 시작하는 중…", " sur ": " / ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "여기에 .zip 압축을 풀까요? (취소: 그대로 보내기)", "envoyés": "개 업로드됨", "Pas un .zip lisible": "읽을 수 없는 .zip 파일입니다", "Compression non prise en charge": "지원하지 않는 압축 방식입니다", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "여기에 익스팬션을 설치할까요? (취소: .xpn 그대로 보내기)", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "이 페이지에서 처리하기에 너무 큽니다(4 GB 초과). 그대로 보내세요", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "보호된 익스팬션: 그대로 보냅니다. MPC에서 설치하세요 (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "카드를 컴퓨터에서 사용 중입니다 (SD card access). 컴퓨터에서 꺼내면 자동으로 MPC로 돌아옵니다."}, "nl": {"Afficher le menu": "Menu tonen", "Réduire le menu": "Menu verbergen", "Non connecté": "Niet verbonden", "Redémarrage": "Bezig met herstarten", "Aucune": "Geen", "Pas de carte SD dans le MPC": "Geen SD-kaart in de MPC", "Dépose ici ou choisis": "Sleep hierheen of kies", "Le MPC ne répond plus": "De MPC reageert niet meer", "Échec": "Mislukt", "Appuie sur INSTALL sur le MPC pour passer à ": "Druk op INSTALL op de MPC om bij te werken naar ", "Mis à jour : ": "Bijgewerkt naar ", "La mise à jour a échoué": "Bijwerken mislukt", "Installé : ": "Geïnstalleerd: ", "Aucun pour l'instant": "Nog geen", "Pas de carte SD": "Geen SD-kaart", "Supprimer": "Verwijderen", "Supprimer ": "Verwijderen: ", "Supprimé : ": "Verwijderd: ", "Impossible d'ouvrir ce dossier": "Deze map kan niet worden geopend", "Vide. Dépose des fichiers ici.": "Leeg. Sleep bestanden hierheen.", "Vide": "Leeg", "Carte SD": "SD-kaart", "Écouter": "Afspelen", "Télécharger": "Downloaden", "Nom du nouveau dossier": "Naam van de nieuwe map", "Envoi…": "Verzenden…", "Sauvegarde du projet…": "Project opslaan…", "Vérification de la mise à jour…": "Update controleren…", "Copie sur la carte…": "Naar de kaart kopiëren…", "Redémarrage…": "Herstarten…", " sur ": " van ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "De .zip hier uitpakken? (Annuleren: ongewijzigd verzenden)", "envoyés": "verzonden", "Pas un .zip lisible": "Geen leesbare .zip", "Compression non prise en charge": "Compressie niet ondersteund", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "De uitbreiding hier installeren? (Annuleren: de .xpn ongewijzigd verzenden)", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "Te groot voor deze pagina (meer dan 4 GB): verzend het ongewijzigd", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "Beveiligde uitbreiding: ze wordt ongewijzigd verzonden; installeer ze vanaf de MPC (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "De kaart is uitgeleend aan de computer (SD card access). Werp ze uit op de computer: ze komt vanzelf terug op de MPC."}, "ru": {"Afficher le menu": "Показать меню", "Réduire le menu": "Скрыть меню", "Non connecté": "Нет соединения", "Redémarrage": "Перезапуск", "Aucune": "Нет", "Pas de carte SD dans le MPC": "В MPC нет SD-карты", "Dépose ici ou choisis": "Перетащите сюда или выберите", "Le MPC ne répond plus": "MPC перестал отвечать", "Échec": "Ошибка", "Appuie sur INSTALL sur le MPC pour passer à ": "Нажмите INSTALL на MPC, чтобы обновить до ", "Mis à jour : ": "Обновлено до ", "La mise à jour a échoué": "Не удалось обновить", "Installé : ": "Установлено: ", "Aucun pour l'instant": "Пока нет", "Pas de carte SD": "Нет SD-карты", "Supprimer": "Удалить", "Supprimer ": "Удалить ", "Supprimé : ": "Удалено: ", "Impossible d'ouvrir ce dossier": "Не удаётся открыть эту папку", "Vide. Dépose des fichiers ici.": "Пусто. Перетащите файлы сюда.", "Vide": "Пусто", "Carte SD": "SD-карта", "Écouter": "Прослушать", "Télécharger": "Скачать", "Nom du nouveau dossier": "Имя новой папки", "Envoi…": "Отправка…", "Sauvegarde du projet…": "Сохранение проекта…", "Vérification de la mise à jour…": "Проверка обновления…", "Copie sur la carte…": "Копирование на карту…", "Redémarrage…": "Перезапуск…", " sur ": " из ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "Распаковать .zip здесь? (Отмена: отправить как есть)", "envoyés": "отправлено", "Pas un .zip lisible": "Не удаётся прочитать .zip", "Compression non prise en charge": "Сжатие не поддерживается", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "Установить расширение здесь? (Отмена: отправить .xpn как есть)", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "Слишком большой файл для этой страницы (больше 4 ГБ): отправьте его как есть", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "Защищённое расширение: оно отправляется как есть, установите его на MPC (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "Карта передана компьютеру (SD card access). Извлеките её на компьютере, и она сама вернётся в MPC."}, "uk": {"Afficher le menu": "Показати меню", "Réduire le menu": "Сховати меню", "Non connecté": "Немає з’єднання", "Redémarrage": "Перезапуск", "Aucune": "Немає", "Pas de carte SD dans le MPC": "У MPC немає SD-карти", "Dépose ici ou choisis": "Перетягніть сюди або виберіть", "Le MPC ne répond plus": "MPC перестав відповідати", "Échec": "Помилка", "Appuie sur INSTALL sur le MPC pour passer à ": "Натисніть INSTALL на MPC, щоб оновити до ", "Mis à jour : ": "Оновлено до ", "La mise à jour a échoué": "Не вдалося оновити", "Installé : ": "Встановлено: ", "Aucun pour l'instant": "Поки немає", "Pas de carte SD": "Немає SD-карти", "Supprimer": "Видалити", "Supprimer ": "Видалити ", "Supprimé : ": "Видалено: ", "Impossible d'ouvrir ce dossier": "Не вдається відкрити цю папку", "Vide. Dépose des fichiers ici.": "Порожньо. Перетягніть файли сюди.", "Vide": "Порожньо", "Carte SD": "SD-карта", "Écouter": "Прослухати", "Télécharger": "Завантажити", "Nom du nouveau dossier": "Назва нової папки", "Envoi…": "Надсилання…", "Sauvegarde du projet…": "Збереження проєкту…", "Vérification de la mise à jour…": "Перевірка оновлення…", "Copie sur la carte…": "Копіювання на карту…", "Redémarrage…": "Перезапуск…", " sur ": " з ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "Розпакувати .zip тут? (Скасувати: надіслати як є)", "envoyés": "надіслано", "Pas un .zip lisible": "Не вдається прочитати .zip", "Compression non prise en charge": "Стиснення не підтримується", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "Встановити розширення тут? (Скасувати: надіслати .xpn як є)", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "Завеликий файл для цієї сторінки (понад 4 ГБ): надішліть його як є", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "Захищене розширення: воно надсилається як є, встановіть його на MPC (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "Карту передано комп’ютеру (SD card access). Вийміть її на комп’ютері, і вона сама повернеться в MPC."}, "pt": {"Afficher le menu": "Mostrar o menu", "Réduire le menu": "Ocultar o menu", "Non connecté": "Sem ligação", "Redémarrage": "A reiniciar", "Aucune": "Nenhum", "Pas de carte SD dans le MPC": "Não há cartão SD na MPC", "Dépose ici ou choisis": "Larga aqui ou escolhe", "Le MPC ne répond plus": "A MPC deixou de responder", "Échec": "Falhou", "Appuie sur INSTALL sur le MPC pour passer à ": "Prime INSTALL na MPC para passar à ", "Mis à jour : ": "Atualizado para ", "La mise à jour a échoué": "A atualização falhou", "Installé : ": "Instalado: ", "Aucun pour l'instant": "Ainda nenhum", "Pas de carte SD": "Sem cartão SD", "Supprimer": "Eliminar", "Supprimer ": "Eliminar ", "Supprimé : ": "Eliminado: ", "Impossible d'ouvrir ce dossier": "Não é possível abrir esta pasta", "Vide. Dépose des fichiers ici.": "Vazia. Larga ficheiros aqui.", "Vide": "Vazia", "Carte SD": "Cartão SD", "Écouter": "Ouvir", "Télécharger": "Transferir", "Nom du nouveau dossier": "Nome da nova pasta", "Envoi…": "A enviar…", "Sauvegarde du projet…": "A guardar o projeto…", "Vérification de la mise à jour…": "A verificar a atualização…", "Copie sur la carte…": "A copiar para o cartão…", "Redémarrage…": "A reiniciar…", " sur ": " de ", "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)": "Descomprimir o .zip aqui? (Cancelar: enviar tal como está)", "envoyés": "enviados", "Pas un .zip lisible": "Não é um .zip legível", "Compression non prise en charge": "Compressão não suportada", "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)": "Instalar a expansão aqui? (Cancelar: enviar o .xpn tal como está)", "Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel": "Demasiado grande para a página (mais de 4 GB): envia-o tal como está", "Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)": "Expansão protegida: segue tal como está; instala-a na MPC (Push)", "La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.": "O cartão está emprestado ao computador (SD card access). Ejeta-o no computador: volta sozinho à MPC."}};
const tr = s => (TR[LANGUAGE] && s in TR[LANGUAGE]) ? TR[LANGUAGE][s] : s;
// The same page in another language: French at /, the others under /<language>.
function pageIn(language) {
  const base = location.pathname.replace(/^\/(en|de|it|es|pl|zh|ja|ko|nl|ru|uk|pt)(?=\/|$)/, "") || "/";
  return language === "fr" ? base : "/" + language + (base === "/" ? "" : base);
}
async function goLanguage(language, keep) {
  let to = pageIn(language);
  try { const r = await fetch(to, {method: "HEAD"}); if (!r.ok) to = language === "fr" ? "/" : "/" + language; } catch (e) {}
  if (keep) try { localStorage.setItem("lang", language); } catch (e) {}
  location.href = to + location.hash;
}
(() => {
  let want = null;
  try { want = localStorage.getItem("lang"); } catch (e) {}
  const here = location.pathname.match(/^\/(en|de|it|es|pl|zh|ja|ko|nl|ru|uk|pt)(?=\/|$)/);
  const shown = here ? here[1] : "fr";
  // a page in French and English only (the manual) is left alone in a language it does not have
  if (want && LANGUAGES.includes(want) && want !== shown && !(shown === "en" && location.pathname.startsWith("/en/docs"))) { goLanguage(want, false); return; }
  const list = document.getElementById("langs");
  document.addEventListener("click", e => { if (!list.contains(e.target)) list.open = false; });
  list.addEventListener("keydown", e => { if (e.key === "Escape") { list.open = false; list.querySelector("summary").focus(); } });
  document.querySelectorAll("#langs a").forEach(a => {
    if (a.dataset.lang === shown) {
      a.classList.add("here");
      a.setAttribute("aria-current", "true");
      document.getElementById("lang-name").textContent = a.textContent;
    }
    a.addEventListener("click", e => { e.preventDefault(); goLanguage(a.dataset.lang, true); });
  });
})();

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const tones = ["var(--coral)", "var(--amber)", "var(--mint)", "var(--lilac)"];

// The MPC answers one request at a time: no status asks while a file is on its way, and one at a time.
let sending = false, asking = false, last = null;

function link(state, word) {
  const el = $("#link");
  el.dataset.state = state;
  $("#link-word").textContent = word;
}

async function status() {
  try {
    const s = await (await fetch("/status", {cache: "no-store"})).json();
    link(update.watching ? "busy" : "on", "Perfect'OS " + s.version);
    device.show(s);
    last = s;
    return s;
  } catch (e) {
    link(update.watching === "install" ? "busy" : "off", update.watching === "install" ? tr("Redémarrage") : tr("Non connecté"));
    device.lost();
    return null;
  }
}

function gb(bytes) { return bytes >= 1e9 ? (bytes / 1e9).toFixed(1) + " GB" : Math.round(bytes / 1e6) + " MB"; }

// ---- The device page ----

const device = {
  here: !!$("#device"),
  show(s) {
    if (!this.here) return;
    $("#v-version").textContent = s.version;
    $("#g-version").style.width = "100%";
    if (s.card) {
      $("#v-card").innerHTML = gb(s.card_free) + "<small>free</small>";
      $("#g-card").style.width = (s.card_total ? 100 * (1 - s.card_free / s.card_total) : 0) + "%";
    } else {
      $("#v-card").textContent = tr("Aucune");
      $("#g-card").style.width = "0";
    }
    if (s.card !== this.card) { this.card = s.card; plugins(); }
    update.follow(s);
    panels.forEach(p => p.ready());
  },
  lost() {
    if (!this.here) return;
    this.card = false;
    panels.forEach(p => p.ready());
  },
};

// One upload panel: its drop zone, file, gauge, button and line of words.
function Panel(el, path) {
  const input = $("input", el), drop = $("[data-drop]", el);
  const self = {
    el, file: null, busy: false,
    say(text, kind) { const p = $("[data-say]", el); p.textContent = text || ""; p.className = "say" + (kind ? " " + kind : ""); },
    bar(part) { $("[data-bar]", el).style.width = (part * 100) + "%"; },
    ready() {
      el.classList.toggle("busy", self.busy);
      $("[data-send]", el).disabled = self.busy || !self.file || !device.card;
      if (!device.card && !self.busy && last) self.say(last.card === false ? tr("Pas de carte SD dans le MPC") : "", "bad");
    },
    pick(file) {
      if (file && !/\.zip$/i.test(file.name)) { self.say("Not a .zip", "bad"); return; }
      self.file = file || null;
      $("[data-name]", el).textContent = file ? file.name : $("[data-name]", el).dataset.empty;
      $("[data-hint]", el).textContent = file ? gb(file.size) : tr("Dépose ici ou choisis");
      drop.classList.toggle("chosen", !!file);
      self.say("");
      self.bar(0);
      self.ready();
    },
    send(done) {
      const file = self.file;
      self.busy = sending = true;
      self.ready();
      self.say(tr("Envoi…"));
      const xhr = new XMLHttpRequest();
      xhr.open("POST", path + "?name=" + encodeURIComponent(file.name));
      xhr.setRequestHeader("X-Melodee", "1");
      xhr.setRequestHeader("Content-Type", "application/zip");
      xhr.upload.onprogress = e => { if (e.lengthComputable) self.bar(e.loaded / e.total); };
      xhr.upload.onload = () => { self.bar(1); self.say(path === "/update" ? "Checking the zip…" : "Unzipping…"); };
      xhr.onerror = () => { sending = self.busy = false; self.say(tr("Le MPC ne répond plus"), "bad"); self.ready(); done(null); };
      xhr.onload = () => {
        sending = false;
        let r = {};
        try { r = JSON.parse(xhr.responseText); } catch (e) {}
        self.pick(null);
        done(xhr.status === 200 ? r : {error: r.error || tr("Échec")});
      };
      xhr.send(file);
    },
  };
  $("[data-name]", el).dataset.empty = $("[data-name]", el).textContent;
  input.addEventListener("change", () => self.pick(input.files[0]));
  drop.addEventListener("dragover", e => { e.preventDefault(); drop.classList.add("over"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("over"));
  drop.addEventListener("drop", e => { e.preventDefault(); drop.classList.remove("over"); if (!self.busy) self.pick(e.dataTransfer.files[0]); });
  $("[data-send]", el).addEventListener("click", () => self.file && self.send(el.id === "update" ? update.sent : installed));
  return self;
}

const panels = device.here ? [Panel($("#update"), "/update"), Panel($("#plugins"), "/plugin")] : [];
const [updatePanel, pluginPanel] = panels;

// The update: sent, asked on the MPC, then the MPC's own steps, then the restart.
const update = {
  watching: null, from: "",
  order: ["send", "ask", "saving", "checking", "writing", "starting"],
  step(name, how) {
    const at = this.order.indexOf(name);
    $$("#update .steps li").forEach((li, i) => {
      li.className = i < at ? "done" : i === at ? how || "now" : "";
    });
  },
  sent(r) {
    if (!r) { update.step("send", "failed"); return; }
    if (r.error) { updatePanel.busy = false; updatePanel.say(r.error, "bad"); update.step("send", "failed"); updatePanel.ready(); return; }
    update.watching = "offer";
    update.from = last ? last.version : "";
    update.step("ask", "now wait");
    updatePanel.say(tr("Appuie sur INSTALL sur le MPC pour passer à ") + r.offered, "ask");
  },
  follow(s) {
    if (!updatePanel) return;
    if (this.watching && this.from && s.version !== this.from) {
      this.watching = null;
      $$("#update .steps li").forEach(li => li.className = "done");
      updatePanel.busy = false;
      updatePanel.say(tr("Mis à jour : ") + s.version, "ok");
      return;
    }
    if (!this.watching) return;
    const words = {saving: tr("Sauvegarde du projet…"), checking: tr("Vérification de la mise à jour…"), writing: tr("Copie sur la carte…"), starting: tr("Redémarrage…")};
    if (s.phase === "failed") {
      this.step(this.order[Math.max(2, this.order.indexOf(this.lastPhase || "saving"))], "failed");
      updatePanel.say(s.error || tr("La mise à jour a échoué"), "bad");
      this.watching = null;
      updatePanel.busy = false;
    } else if (words[s.phase]) {
      this.watching = "install";
      this.lastPhase = s.phase;
      this.step(s.phase);
      updatePanel.say(words[s.phase], "ask");
    } else if (this.watching === "offer" && !s.offer) {
      this.watching = null;
      this.step("ask", "failed");
      updatePanel.busy = false;
      updatePanel.say("LATER on the MPC: not installed", "");
    }
  },
};
if (device.here) update.step("none");

function installed(r) {
  pluginPanel.busy = false;
  if (!r) return;
  if (r.error) { pluginPanel.say(r.error, "bad"); pluginPanel.ready(); return; }
  pluginPanel.say(tr("Installé : ") + (r.installed || []).join(", "), "ok");
  plugins(r.installed || []);
}

async function plugins(fresh = []) {
  if (!device.here) return;
  const list = $("#plugin-list");
  try {
    const p = await (await fetch("/plugins", {cache: "no-store"})).json();
    list.innerHTML = "";
    const real = p.plugins.filter(x => !x.folder || x.loadable);
    const ready = real.filter(x => x.loadable).length;
    $("#v-plugins").innerHTML = p.card ? ready + (real.length > ready ? "<small>of " + real.length + "</small>" : "") : "–";
    $("#g-plugins").style.width = real.length ? (100 * ready / real.length) + "%" : "0";
    if (!p.plugins.length) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = p.card ? tr("Aucun pour l'instant") : tr("Pas de carte SD");
      list.append(li);
      return;
    }
    p.plugins.forEach((item, n) => {
      const li = document.createElement("li");
      li.style.setProperty("--stripe", tones[n % 4]);
      if (item.why) li.classList.add("off");
      if (fresh.includes(item.file)) li.classList.add("new");
      const name = document.createElement("span");
      name.className = "name";
      name.textContent = item.name;
      li.append(name);
      if (item.why) {
        const why = document.createElement("span");
        why.className = "why";
        why.textContent = item.why;
        li.append(why);
      }
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = item.folder ? "FOLDER" : item.format;
      li.append(chip);
      const del = document.createElement("button");
      del.type = "button";
      del.className = "act del";
      del.title = tr("Supprimer");
      del.setAttribute("aria-label", tr("Supprimer ") + item.name);
      del.innerHTML = glyphs.del;
      del.addEventListener("click", () => removePlugin(item));
      li.append(del);
      list.append(li);
    });
  } catch (e) { /* the next status ask says whether the MPC is there */ }
}

async function removePlugin(item) {
  const what = item.folder ? `Delete the folder "${item.file}" and everything in it?` : `Delete ${item.name} (${item.file})?`;
  if (!confirm(what + " This cannot be undone.")) return;
  try {
    const r = await fetch("/plugin/delete?file=" + encodeURIComponent(item.file), {method: "POST", headers: {"X-Melodee": "1"}, body: ""});
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || "Failed");
    pluginPanel.say(tr("Supprimé : ") + item.name, "ok");
  } catch (e) { pluginPanel.say(e.message, "bad"); }
  plugins();
}

// ---- Files: the card's folders ----

const glyphs = {
  dir: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 5h5.5l1.5 2h8v9h-15z" fill="currentColor" opacity=".9"/></svg>',
  audio: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h1.5M6 6v8M9 3v14M12 7v6M15 5v10M17.5 9v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>',
  file: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.5h6.5l3.5 3.5v11.5H5z M11.5 2.5V6H15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 3v10l8.5-5z" fill="currentColor"/></svg>',
  stop: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="4" width="8" height="8" rx="1" fill="currentColor"/></svg>',
  save: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  del: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.7 9h5.6l.7-9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
};
const audioKinds = /\.(wav|mp3|flac|ogg|oga|aif|aiff)$/i;

const files = {
  here: !!$("#files"),
  path: "", writable: false, fresh: new Set(), playing: "",
  rel(name) { return this.path ? this.path + "/" + name : name; },
  url(rel, save) { return "/file?path=" + encodeURIComponent(rel) + (save ? "&save=1" : ""); },
  size(n) { return n >= 1e9 ? (n / 1e9).toFixed(1) + " GB" : n >= 1e6 ? (n / 1e6).toFixed(1) + " MB" : n >= 1e3 ? Math.round(n / 1e3) + " KB" : n + " B"; },
  when(t) {
    if (!t) return "";
    const d = new Date(t * 1000);
    return d.toLocaleDateString(undefined, {day: "numeric", month: "short", year: d.getFullYear() === new Date().getFullYear() ? undefined : "numeric"});
  },
  async open(path) {
    this.path = path;
    const list = $("#entries");
    let r;
    try { r = await fetch("/list?path=" + encodeURIComponent(path), {cache: "no-store"}); } catch (e) { return; }
    const data = await r.json().catch(() => ({}));
    this.crumbs();
    list.innerHTML = "";
    if (!r.ok) { this.say(data.error === "card-lent" ? tr("La carte est prêtée à l'ordinateur (SD card access). Éjecte-la sur l'ordinateur : elle revient toute seule sur le MPC.") : data.error || tr("Impossible d'ouvrir ce dossier")); this.writable = false; this.tools(); return; }
    this.writable = data.writable;
    this.tools();
    if (!data.entries.length) { this.say(this.writable ? tr("Vide. Dépose des fichiers ici.") : tr("Vide")); return; }
    data.entries.forEach(e => list.append(this.row(e)));
    this.fresh.clear();
  },
  say(words) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = words;
    $("#entries").append(li);
  },
  tools() {
    $("#tools").hidden = !this.writable;
    $("#readonly").hidden = this.writable || !last || !last.card;
  },
  crumbs() {
    const nav = $("#crumbs");
    nav.innerHTML = "";
    const parts = this.path ? this.path.split("/") : [];
    const link = (label, to) => {
      const a = document.createElement("a");
      a.href = "#" + to.split("/").map(encodeURIComponent).join("/");
      a.textContent = label;
      return a;
    };
    nav.append(link(tr("Carte SD"), ""));
    parts.forEach((p, i) => {
      const s = document.createElement("span");
      s.className = "sep";
      s.textContent = "/";
      nav.append(s, link(p, parts.slice(0, i + 1).join("/")));
    });
  },
  row(e) {
    const li = document.createElement("li");
    const rel = this.rel(e.name);
    const audio = !e.dir && audioKinds.test(e.name);
    li.className = "entry " + (e.dir ? "dir" : audio ? "audio" : "file");
    li.style.setProperty("--stripe", e.dir ? "var(--amber)" : audio ? "var(--mint)" : "var(--lilac)");
    if (this.fresh.has(e.name)) li.classList.add("fresh");
    if (rel === this.playing) li.classList.add("playing");
    li.innerHTML = glyphs[e.dir ? "dir" : audio ? "audio" : "file"];
    const name = document.createElement("span");
    name.className = "name";
    name.textContent = e.name;
    const size = document.createElement("span");
    size.className = "meta";
    size.textContent = e.dir ? "" : this.size(e.size);
    const when = document.createElement("span");
    when.className = "meta when";
    when.textContent = this.when(e.time);
    const acts = document.createElement("span");
    acts.className = "acts";
    const act = (kind, title, run) => {
      const b = document.createElement(kind === "save" ? "a" : "button");
      b.className = "act " + kind;
      b.title = title;
      b.setAttribute("aria-label", title + " " + e.name);
      b.innerHTML = glyphs[kind === "play" && rel === this.playing ? "stop" : kind];
      if (kind === "save") { b.href = this.url(rel, true); b.setAttribute("download", e.name); }
      else b.addEventListener("click", ev => { ev.stopPropagation(); run(); });
      return b;
    };
    if (audio) acts.append(act("play", tr("Écouter"), () => this.play(rel)));
    if (!e.dir) acts.append(act("save", tr("Télécharger")));
    if (this.writable) acts.append(act("del", tr("Supprimer"), () => this.remove(e)));
    li.append(name, size, when, acts);
    if (e.dir) li.addEventListener("click", () => { location.hash = rel.split("/").map(encodeURIComponent).join("/"); });
    else if (audio) li.addEventListener("click", () => this.play(rel));
    return li;
  },
  play(rel) {
    const player = $("#player");
    if (this.playing === rel) { player.pause(); this.playing = ""; }
    else { player.src = this.url(rel); player.play().catch(() => {}); this.playing = rel; }
    this.mark();
  },
  mark() {
    $$("#entries .entry").forEach(li => {
      const rel = this.rel($(".name", li).textContent);
      const on = rel === this.playing;
      li.classList.toggle("playing", on);
      const b = $(".act.play", li);
      if (b) b.innerHTML = glyphs[on ? "stop" : "play"];
    });
  },
  async post(path) {
    const r = await fetch(path, {method: "POST", headers: {"X-Melodee": "1"}, body: ""});
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || "Failed");
    return data;
  },
  async folder() {
    const name = prompt(tr("Nom du nouveau dossier"));
    if (!name) return;
    try {
      await this.post("/mkdir?path=" + encodeURIComponent(this.path) + "&name=" + encodeURIComponent(name.trim()));
      this.fresh.add(name.trim());
      this.open(this.path);
    } catch (e) { alert(e.message); }
  },
  async remove(e) {
    const what = e.dir ? `Delete the folder "${e.name}" and everything in it?` : `Delete "${e.name}"?`;
    if (!confirm(what + " This cannot be undone.")) return;
    try {
      if (this.playing === this.rel(e.name)) this.play(this.playing);
      await this.post("/delete?path=" + encodeURIComponent(this.rel(e.name)));
      this.open(this.path);
    } catch (err) { alert(err.message); }
  },
  // Files one at a time (the MPC serves one request at a time), into the folder open when they were dropped.
  // Perfect'OS: an item may carry the folder it sits in (a kit folder sent whole, a kit .zip unpacked here):
  // those folders are made first, under the one open.
  async upload(list) {
    let items = [...list].map(f => f.file ? f : {file: f, dir: (f.webkitRelativePath || "").split("/").slice(0, -1).join("/")});
    items = items.filter(i => i.file.size >= 0 && !/(^|\/)(__MACOSX|\.)/.test(i.dir + "/" + i.file.name));
    if (!items.length || !this.writable) return;
    const into = this.path;
    // A kit .zip or an MPC expansion (.xpn, a zip too): unpacked here, an expansion into a folder of its name
    // (asked first; Cancel sends the file as it is). A protected .xpn (encrypted) goes as it is: Push installs it
    // from the MPC's browser.
    const zips = items.filter(i => /\.(zip|xpn)$/i.test(i.file.name));
    const xpn = zips.some(i => /\.xpn$/i.test(i.file.name));
    if (zips.length && confirm(tr(xpn ? "Installer l'extension ici ? (Annuler : envoyer le .xpn tel quel)" : "Décompresser le .zip ici ? (Annuler : l'envoyer tel quel)"))) {
      const rest = items.filter(i => !zips.includes(i));
      for (const z of zips) {
        try { rest.push(...await unzipItems(z.file, z.dir)); }
        catch (e) { alert(z.file.name + ": " + e.message); if (e.protectedZip) rest.push(z); }
      }
      items = rest;
    }
    sending = true;
    $("#queue").hidden = false;
    // The folders, parents first; one already there is fine.
    const dirs = [...new Set(items.flatMap(i => i.dir.split("/").filter(Boolean).map((_, k, a) => a.slice(0, k + 1).join("/"))))]
      .sort((a, b) => a.split("/").length - b.split("/").length);
    for (const d of dirs) {
      const parent = [into, ...d.split("/").slice(0, -1)].filter(Boolean).join("/");
      await this.post("/mkdir?path=" + encodeURIComponent(parent) + "&name=" + encodeURIComponent(d.split("/").pop())).catch(() => {});
    }
    let done = 0, failed = [];
    for (const item of items) {
      const dir = item.dir, file = item.make ? await item.make() : item.file; // an unzipped entry: read now, one at a time
      const where = [into, dir].filter(Boolean).join("/");
      $("#queue-words").textContent = `${done + 1}${tr(" sur ")}${items.length} · ${dir ? dir + "/" : ""}${file.name}`;
      $("#queue-bar").style.width = "0";
      const r = await new Promise(resolve => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/upload?path=" + encodeURIComponent(where) + "&name=" + encodeURIComponent(file.name));
        xhr.setRequestHeader("X-Melodee", "1");
        xhr.setRequestHeader("Content-Type", "application/octet-stream");
        xhr.upload.onprogress = e => { if (e.lengthComputable) $("#queue-bar").style.width = (100 * e.loaded / e.total) + "%"; };
        xhr.onload = () => { let d = {}; try { d = JSON.parse(xhr.responseText); } catch (e) {} resolve(xhr.status === 200 ? d : {error: d.error || "Failed"}); };
        xhr.onerror = () => resolve({error: tr("Le MPC ne répond plus")});
        xhr.send(file);
      });
      done++;
      if (r.error) failed.push(file.name + ": " + r.error);
      else this.fresh.add(dir ? dir.split("/")[0] : r.name);
    }
    sending = false;
    $("#queue-words").textContent = failed.length ? failed.join(" · ") : `${done} ${tr("envoyés")}`;
    $("#queue-bar").style.width = "100%";
    setTimeout(() => { if (!sending) $("#queue").hidden = true; }, failed.length ? 8000 : 2500);
    if (this.path === into) this.open(into);
  },
  start() {
    if (!this.here) return;
    const go = () => this.open(decodeURIComponent(location.hash.slice(1)).split("/").filter(Boolean).join("/"));
    addEventListener("hashchange", go);
    $("#player").addEventListener("ended", () => { this.playing = ""; this.mark(); });
    $("#new-folder").addEventListener("click", () => this.folder());
    $("#upload-input").addEventListener("change", e => { this.upload(e.target.files); e.target.value = ""; });
    const kit = $("#upload-folder"); // a kit folder, whole
    if (kit) kit.addEventListener("change", e => { this.upload(e.target.files); e.target.value = ""; });
    const zone = $("#file-list");
    let depth = 0;
    zone.addEventListener("dragenter", e => { e.preventDefault(); if (this.writable && ++depth === 1) zone.classList.add("over"); });
    zone.addEventListener("dragleave", () => { if (--depth <= 0) { depth = 0; zone.classList.remove("over"); } });
    zone.addEventListener("dragover", e => e.preventDefault());
    zone.addEventListener("drop", async e => { // files, or whole folders (a kit) with what is in them
      e.preventDefault(); depth = 0; zone.classList.remove("over");
      const entries = [...e.dataTransfer.items].map(i => i.webkitGetAsEntry && i.webkitGetAsEntry()).filter(Boolean);
      if (entries.some(x => x.isDirectory)) this.upload(await walkEntries(entries, ""));
      else this.upload(e.dataTransfer.files);
    });
    go();
  },
};

// Perfect'OS: a dropped folder's files, each with the folder it sits in (relative to what was dropped).
async function walkEntries(entries, dir) {
  const out = [];
  for (const entry of entries) {
    if (entry.isFile) out.push({file: await new Promise((ok, no) => entry.file(ok, no)), dir});
    else if (entry.isDirectory) {
      const reader = entry.createReader(), children = [];
      for (;;) { const batch = await new Promise((ok, no) => reader.readEntries(ok, no)); if (!batch.length) break; children.push(...batch); }
      out.push(...await walkEntries(children, dir ? dir + "/" + entry.name : entry.name));
    }
  }
  return out;
}

// Perfect'OS: a kit .zip or an .xpn unpacked in the browser, each entry read (stored, or deflated through
// DecompressionStream) only as it is sent, so a large expansion never sits whole in memory. Each file comes with its
// folder; a zip whose files are not all in one folder lands in a folder named after it. An encrypted one throws
// (protectedZip): it can only go as it is.
async function unzipItems(file, dir) {
  const slice = async (from, to) => new Uint8Array(await file.slice(from, to).arrayBuffer());
  const tailFrom = Math.max(0, file.size - 65557), tail = await slice(tailFrom, file.size), tv = new DataView(tail.buffer);
  let end = -1;
  for (let i = tail.length - 22; i >= 0; i--) if (tv.getUint32(i, true) === 0x06054b50) { end = i; break; }
  if (end < 0) throw new Error(tr("Pas un .zip lisible"));
  const count = tv.getUint16(end + 10, true), dirSize = tv.getUint32(end + 12, true), dirAt = tv.getUint32(end + 16, true);
  if (dirAt === 0xffffffff || count === 0xffff) throw new Error(tr("Fichier trop gros pour la page (plus de 4 Go) : envoie-le tel quel"));
  const cd = await slice(dirAt, dirAt + dirSize), v = new DataView(cd.buffer);
  const names = new TextDecoder();
  const found = [];
  let at = 0;
  for (let n = 0; n < count; n++) {
    if (v.getUint32(at, true) !== 0x02014b50) throw new Error(tr("Pas un .zip lisible"));
    const flags = v.getUint16(at + 8, true), method = v.getUint16(at + 10, true);
    const size = v.getUint32(at + 20, true), plain = v.getUint32(at + 24, true);
    const nameLen = v.getUint16(at + 28, true), extra = v.getUint16(at + 30, true), note = v.getUint16(at + 32, true);
    const local = v.getUint32(at + 42, true);
    const name = names.decode(cd.subarray(at + 46, at + 46 + nameLen)).split(String.fromCharCode(92)).join("/");
    at += 46 + nameLen + extra + note;
    const parts = name.split("/").filter(x => x && x !== "." && x !== "..");
    if (name.endsWith("/") || !parts.length || /^(__MACOSX|\.)/.test(parts[0]) || parts[parts.length - 1].startsWith(".")) continue;
    if (flags & 1) { const e = new Error(tr("Extension protégée : elle part telle quelle, installe-la depuis le MPC (Push)")); e.protectedZip = true; throw e; }
    if (method !== 0 && method !== 8) throw new Error(tr("Compression non prise en charge"));
    found.push({parts, method, size, plain, local});
  }
  const one = found.length && found.every(f => f.parts.length > 1 && f.parts[0] === found[0].parts[0]);
  const top = one ? "" : file.name.replace(/\.(zip|xpn)$/i, "");
  return found.map(f => ({
    file: {name: f.parts[f.parts.length - 1], size: f.plain},
    dir: [dir, top, ...f.parts.slice(0, -1)].filter(Boolean).join("/"),
    make: async () => {
      const head = await slice(f.local, f.local + 30), hv = new DataView(head.buffer);
      const begin = f.local + 30 + hv.getUint16(26, true) + hv.getUint16(28, true);
      let body = file.slice(begin, begin + f.size);
      if (f.method === 8) body = await new Response(body.stream().pipeThrough(new DecompressionStream("deflate-raw"))).blob();
      return new File([body], f.parts[f.parts.length - 1]);
    },
  }));
}

// ---- The docs ----

function docs() {
  // On a phone the chapter list starts closed.
  const menu = $(".chapters-menu");
  if (menu && matchMedia("(max-width: 860px)").matches) menu.open = false;
  // The section in view is marked in the side list.
  const links = $$("aside .toc a");
  if (!links.length || !("IntersectionObserver" in window)) return;
  const byId = new Map(links.map(a => [decodeURIComponent(a.hash.slice(1)), a]));
  const seen = new Set();
  const watch = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id));
    const first = $$(".doc h2[id]").find(h => seen.has(h.id));
    if (!first) return;
    links.forEach(a => a.classList.toggle("here", a === byId.get(first.id)));
  }, {rootMargin: "-70px 0px -55% 0px"});
  $$(".doc h2[id]").forEach(h => watch.observe(h));
}

// Perfect'OS: the MPC's screen, live (GET /screen, a PNG about six times a second, only while this page shows).
function screen() {
  const img = $("#mpc-screen");
  if (!img) return;
  const next = () => setTimeout(() => { if (!document.hidden) img.src = "/screen?t=" + Date.now(); else next(); }, 160);
  img.addEventListener("load", next);
  img.addEventListener("error", () => setTimeout(next, 800));
  img.src = "/screen?t=" + Date.now();
}

screen();
docs();
status().then(() => { plugins(); files.start(); });
setInterval(() => {
  if (sending || asking || window.perfectosBusy) return; // Perfect'OS: Beat-Train polls the pads instead
  asking = true;
  status().finally(() => { asking = false; });
}, 1500);

// Perfect'OS: reading room. On the guide's pages the ☰ button folds the column on the left away (On this page, the chapters), remembered by the
// browser; the header slides away while the page scrolls down and comes back on the way up; an empty chapter column
// takes no room.
(function () {
  const top = document.querySelector(".top");
  if (!top) return;
  const layout = document.querySelector(".doc-layout");
  const aside = layout && layout.querySelector("aside");
  if (aside && !aside.textContent.trim()) layout.classList.add("no-aside");
  if (!aside || !aside.textContent.trim()) return; // only the guide's pages have a column to fold
  const button = document.createElement("button");
  button.type = "button";
  button.className = "navtoggle";
  button.innerHTML = '<span class="bars"></span>';
  const set = hidden => {
    document.body.classList.toggle("nav-hidden", hidden);
    button.setAttribute("aria-pressed", hidden ? "true" : "false");
    button.title = button.ariaLabel = tr(hidden ? "Afficher le menu" : "Réduire le menu");
    try { localStorage.setItem("navHidden", hidden ? "1" : "0"); } catch (e) {}
  };
  button.addEventListener("click", () => set(!document.body.classList.contains("nav-hidden")));
  top.insertBefore(button, top.firstChild);
  // The same switch where it is looked for: "Masquer le menu" at the column's top, and while it is folded a "Menu" tab
  // on the page's left edge to bring it back.
  const english = document.documentElement.lang !== "fr";
  const fold = document.createElement("button");
  fold.type = "button";
  fold.className = "aside-fold";
  fold.textContent = english ? "‹ Hide the menu" : "‹ Masquer le menu";
  fold.addEventListener("click", () => set(true));
  aside.insertBefore(fold, aside.firstChild);
  const unfold = document.createElement("button");
  unfold.type = "button";
  unfold.className = "aside-unfold";
  unfold.textContent = "Menu ›";
  unfold.title = english ? "Show the menu" : "Afficher le menu";
  unfold.addEventListener("click", () => set(false));
  document.body.appendChild(unfold);
  let saved = null;
  try { saved = localStorage.getItem("navHidden"); } catch (e) {}
  set(saved === "1");
  let last = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (Math.abs(y - last) < 8) return;
    document.body.classList.toggle("top-away", y > last && y > 80);
    last = y;
  }, {passive: true});
})();
