// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Perfect'OS contributors
// The Get more tab (modules.html, modules.js) is written in English; this puts its words in the page's language
// (<html lang>), as the page is read and as modules.js writes to it. English is left as it is. Loaded before modules.js.
//
// WORDS: English => the word in each language, in the order of LANGS. In the English:
//   #   a number (3, 12.5, 1.1.0)
//   *   a name, kept as it is (a plug-in's, a file's), never across the end of a sentence
//   ~   words of the page or the MPC, put in the language too where they are known (a reason, a time, a list)
//   |   between the pieces of a line cut by <strong>, <kbd> or <a>: each piece goes where its English was
//   @x  first: only in an element of class x, or in an <x>
// The words are those of the MPC's own screen (ui/words), of app.js and of the guide (docs/<language>/guide/plug-ins.md).
// They come back in the same order. A reason from the MPC is written here with a capital and no full stop, and found with
// or without them; several sentences in a row are found one by one. What is not here stays English.
// tests/modules_words.js checks it.
"use strict";
(() => {
  const LANGS = ["fr", "de", "it", "es", "pl", "zh", "ja", "ko", "nl", "ru", "uk", "pt"];

  const WORDS = {
    // ---- The head, and the two sides
    "Get more": ["Plus de plug-ins", "Mehr Plug-ins", "Altri plug-in", "Más plug-ins", "Więcej wtyczek", "更多插件", "プラグイン追加", "플러그인 추가", "Meer plug-ins", "Ещё плагины", "Ще плагіни", "Mais plug-ins"],
    "From": ["Source", "Quelle", "Fonte", "Fuente", "Źródło", "来源", "入手先", "출처", "Bron", "Источник", "Джерело", "Fonte"],
    "Check again": ["Revérifier", "Erneut prüfen", "Controlla di nuovo", "Comprobar otra vez", "Sprawdź ponownie", "重新检查", "もう一度確認", "다시 확인", "Opnieuw controleren", "Проверить снова", "Перевірити знову", "Verificar outra vez"],
    "Instruments and effects for Perfect'OS. They install onto the SD card, ready in the plug-in picker.": [
      "Des instruments et des effets pour Perfect'OS. Ils s'installent sur la carte SD, prêts dans le sélecteur de plug-ins.",
      "Instrumente und Effekte für Perfect'OS. Sie werden auf der SD-Karte installiert und stehen dann in der Plug-in-Auswahl.",
      "Strumenti ed effetti per Perfect'OS. Si installano sulla scheda SD, pronti nella scelta dei plug-in.",
      "Instrumentos y efectos para Perfect'OS. Se instalan en la tarjeta SD, listos en el selector de plug-ins.",
      "Instrumenty i efekty dla Perfect'OS. Instalują się na karcie SD i są gotowe w wyborze wtyczek.",
      "Perfect'OS 的乐器和效果。它们安装到 SD 卡上，然后就能在插件选择器里使用。",
      "Perfect'OS用のインストゥルメントとエフェクトです。SDカードにインストールされ、プラグイン選択ですぐに使えます。",
      "Perfect'OS용 악기와 이펙트입니다. SD 카드에 설치되고, 플러그인 선택 화면에서 바로 쓸 수 있습니다.",
      "Instrumenten en effecten voor Perfect'OS. Ze komen op de SD-kaart en staan dan klaar in de plug-inkiezer.",
      "Инструменты и эффекты для Perfect'OS. Они устанавливаются на SD-карту и сразу видны в выборе плагинов.",
      "Інструменти й ефекти для Perfect'OS. Вони встановлюються на SD-карту й одразу видні у виборі плагінів.",
      "Instrumentos e efeitos para o Perfect'OS. Instalam-se no cartão SD, prontos no seletor de plug-ins."],
    "Synths and effects for Perfect'OS, from Schwung's catalog. They install onto the SD card, ready in the rack's slots.": [
      "Des synthés et des effets pour Perfect'OS, du catalogue de Schwung. Ils s'installent sur la carte SD, prêts dans les emplacements du rack.",
      "Synths und Effekte für Perfect'OS, aus dem Katalog von Schwung. Sie werden auf der SD-Karte installiert und stehen dann in den Slots des Racks bereit.",
      "Sintetizzatori ed effetti per Perfect'OS, dal catalogo di Schwung. Si installano sulla scheda SD, pronti negli slot del rack.",
      "Sintetizadores y efectos para Perfect'OS, del catálogo de Schwung. Se instalan en la tarjeta SD, listos en las ranuras del rack.",
      "Syntezatory i efekty dla Perfect'OS z katalogu Schwung. Instalują się na karcie SD i są gotowe w miejscach racka.",
      "来自 Schwung 目录的 Perfect'OS 合成器和效果。它们安装到 SD 卡上，然后就能在机架的槽里使用。",
      "SchwungのカタログにあるPerfect'OS用のシンセとエフェクトです。SDカードにインストールされ、ラックのスロットですぐに使えます。",
      "Schwung 카탈로그에 있는 Perfect'OS용 신스와 이펙트입니다. SD 카드에 설치되고, 랙의 슬롯에서 바로 쓸 수 있습니다.",
      "Synths en effecten voor Perfect'OS, uit de catalogus van Schwung. Ze komen op de SD-kaart en staan dan klaar in de slots van het rack.",
      "Синты и эффекты для Perfect'OS из каталога Schwung. Они устанавливаются на SD-карту и сразу доступны в слотах рэка.",
      "Синти й ефекти для Perfect'OS із каталогу Schwung. Вони встановлюються на SD-карту й одразу доступні в слотах реку.",
      "Sintetizadores e efeitos para o Perfect'OS, do catálogo da Schwung. Instalam-se no cartão SD, prontos nos slots do rack."],

    // ---- The list's state
    "Reading the list": ["Lecture de la liste", "Liste wird gelesen", "Lettura della lista", "Leyendo la lista", "Czytanie listy", "正在读取列表", "リストを読み込み中", "목록 읽는 중", "Lijst wordt gelezen", "Чтение списка", "Читання списку", "A ler a lista"],
    "Reading the catalog": ["Lecture du catalogue", "Katalog wird gelesen", "Lettura del catalogo", "Leyendo el catálogo", "Czytanie katalogu", "正在读取目录", "カタログを読み込み中", "카탈로그 읽는 중", "Catalogus wordt gelezen", "Чтение каталога", "Читання каталогу", "A ler o catálogo"],
    "Checking the list": ["Vérification de la liste", "Liste wird geprüft", "Controllo della lista", "Comprobando la lista", "Sprawdzanie listy", "正在检查列表", "リストを確認中", "목록 확인 중", "Lijst wordt gecontroleerd", "Проверка списка", "Перевірка списку", "A verificar a lista"],
    "Checking the catalog": ["Vérification du catalogue", "Katalog wird geprüft", "Controllo del catalogo", "Comprobando el catálogo", "Sprawdzanie katalogu", "正在检查目录", "カタログを確認中", "카탈로그 확인 중", "Catalogus wordt gecontroleerd", "Проверка каталога", "Перевірка каталогу", "A verificar o catálogo"],
    "List up to date, checked ~": ["Liste à jour, vérifiée ~", "Liste aktuell, geprüft ~", "Lista aggiornata, controllata ~", "Lista al día, comprobada ~", "Lista aktualna, sprawdzona ~", "列表已是最新，检查时间：~", "リストは最新です（確認: ~）", "목록이 최신입니다 (확인: ~)", "Lijst is actueel, gecontroleerd ~", "Список актуален, проверен ~", "Список актуальний, перевірено ~", "Lista atualizada, verificada ~"],
    "Catalog up to date, checked ~": ["Catalogue à jour, vérifié ~", "Katalog aktuell, geprüft ~", "Catalogo aggiornato, controllato ~", "Catálogo al día, comprobado ~", "Katalog aktualny, sprawdzony ~", "目录已是最新，检查时间：~", "カタログは最新です（確認: ~）", "카탈로그가 최신입니다 (확인: ~)", "Catalogus is actueel, gecontroleerd ~", "Каталог актуален, проверен ~", "Каталог актуальний, перевірено ~", "Catálogo atualizado, verificado ~"],
    "Saved copy of the list, from ~": ["Copie gardée de la liste (~)", "Gespeicherte Kopie der Liste (~)", "Copia salvata della lista (~)", "Copia guardada de la lista (~)", "Zapisana kopia listy (~)", "已保存的列表副本（~）", "保存してあるリスト（~）", "저장된 목록 (~)", "Bewaarde kopie van de lijst (~)", "Сохранённая копия списка (~)", "Збережена копія списку (~)", "Cópia guardada da lista (~)"],
    "Saved copy of the catalog, from ~": ["Copie gardée du catalogue (~)", "Gespeicherte Kopie des Katalogs (~)", "Copia salvata del catalogo (~)", "Copia guardada del catálogo (~)", "Zapisana kopia katalogu (~)", "已保存的目录副本（~）", "保存してあるカタログ（~）", "저장된 카탈로그 (~)", "Bewaarde kopie van de catalogus (~)", "Сохранённая копия каталога (~)", "Збережена копія каталогу (~)", "Cópia guardada do catálogo (~)"],
    "No list yet": ["Pas encore de liste", "Noch keine Liste", "Ancora nessuna lista", "Todavía no hay lista", "Nie ma jeszcze listy", "还没有列表", "リストはまだありません", "아직 목록이 없습니다", "Nog geen lijst", "Списка пока нет", "Списку поки немає", "Ainda não há lista"],
    "No catalog yet": ["Pas encore de catalogue", "Noch kein Katalog", "Ancora nessun catalogo", "Todavía no hay catálogo", "Nie ma jeszcze katalogu", "还没有目录", "カタログはまだありません", "아직 카탈로그가 없습니다", "Nog geen catalogus", "Каталога пока нет", "Каталогу поки немає", "Ainda não há catálogo"],
    "just now": ["à l'instant", "gerade eben", "proprio ora", "ahora mismo", "przed chwilą", "刚刚", "たった今", "방금", "zojuist", "только что", "щойно", "agora mesmo"],
    "# min ago": ["il y a # min", "vor # Min.", "# min fa", "hace # min", "# min temu", "# 分钟前", "#分前", "#분 전", "# min geleden", "# мин назад", "# хв тому", "há # min"],
    "# h ago": ["il y a # h", "vor # Std.", "# ore fa", "hace # h", "# godz. temu", "# 小时前", "#時間前", "#시간 전", "# uur geleden", "# ч назад", "# год тому", "há # h"],
    "# days ago": ["il y a # jours", "vor # Tagen", "# giorni fa", "hace # días", "# dni temu", "# 天前", "#日前", "#일 전", "# dagen geleden", "# дн. назад", "# дн. тому", "há # dias"],

    // ---- No internet
    "The MPC can't reach the internet": ["Le sampleur n'a pas accès à internet", "Der MPC erreicht das Internet nicht", "L'MPC non raggiunge internet", "El MPC no llega a internet", "MPC nie ma dostępu do internetu", "MPC 无法上网", "MPCがインターネットにつながりません", "MPC가 인터넷에 연결되지 않습니다", "De MPC heeft geen internet", "MPC не может выйти в интернет", "MPC не може вийти в інтернет", "A MPC não chega à internet"],
    "It goes online through your computer, over the USB cable. Share your computer's internet with the USB network that appeared when you plugged the MPC in (it may be listed as MPC Sample), then try again.": [
      "Il va en ligne par ton ordinateur, avec le câble USB. Partage l'internet de ton ordinateur avec le réseau USB qui est apparu quand tu as branché le sampleur (il s'appelle peut-être MPC Sample), puis réessaie.",
      "Er geht über deinen Computer online, mit dem USB-Kabel. Teile das Internet deines Computers mit dem USB-Netzwerk, das beim Einstecken des MPC erschienen ist (vielleicht heißt es MPC Sample), und versuch es dann noch einmal.",
      "Va online attraverso il tuo computer, con il cavo USB. Condividi internet del computer con la rete USB apparsa quando hai collegato l'MPC (forse si chiama MPC Sample), poi riprova.",
      "Se conecta a través de tu ordenador, con el cable USB. Comparte internet del ordenador con la red USB que apareció cuando enchufaste el MPC (puede llamarse MPC Sample) y vuelve a intentarlo.",
      "Łączy się z siecią przez twój komputer, kablem USB. Udostępnij internet komputera sieci USB, która pojawiła się po podłączeniu MPC (może nazywać się MPC Sample), i spróbuj ponownie.",
      "它通过 USB 线，经由你的电脑上网。把电脑的网络共享给插上 MPC 时出现的那个 USB 网络（名称可能是 MPC Sample），然后重试。",
      "MPCは、USBケーブルでつないだパソコンを通してオンラインになります。MPCをつないだときに現れたUSBネットワーク（MPC Sampleという名前のことがあります）にパソコンのインターネットを共有して、もう一度試してください。",
      "MPC는 USB 케이블로 연결한 컴퓨터를 통해 온라인이 됩니다. MPC를 연결했을 때 나타난 USB 네트워크(이름이 MPC Sample일 수 있습니다)에 컴퓨터의 인터넷을 공유한 다음 다시 시도하세요.",
      "Hij gaat online via je computer, met de USB-kabel. Deel het internet van je computer met het USB-netwerk dat verscheen toen je de MPC aansloot (misschien heet het MPC Sample) en probeer het opnieuw.",
      "Он выходит в сеть через ваш компьютер, по кабелю USB. Откройте доступ к интернету компьютера для сети USB, появившейся при подключении MPC (она может называться MPC Sample), и попробуйте снова.",
      "Він виходить у мережу через ваш комп’ютер, кабелем USB. Поділіться інтернетом комп’ютера з мережею USB, що з’явилася після підключення MPC (вона може називатися MPC Sample), і спробуйте знову.",
      "Fica online através do teu computador, pelo cabo USB. Partilha a internet do computador com a rede USB que apareceu quando ligaste a MPC (pode chamar-se MPC Sample) e tenta outra vez."],
    "Your computer": ["Ton ordinateur", "Dein Computer", "Il tuo computer", "Tu ordenador", "Twój komputer", "你的电脑", "使っているパソコン", "내 컴퓨터", "Je computer", "Ваш компьютер", "Ваш комп’ютер", "O teu computador"],
    "Open |System Settings|, then |General|, then |Sharing|.": [
      "Ouvre |Réglages Système|, puis |Général|, puis |Partage|.",
      "Öffne die |Systemeinstellungen|, dann |Allgemein|, dann |Teilen|.",
      "Apri |Impostazioni di Sistema|, poi |Generali|, poi |Condivisione|.",
      "Abre |Ajustes del Sistema|, luego |General|, luego |Compartir|.",
      "Otwórz |Ustawienia systemowe|, potem |Ogólne|, potem |Udostępnianie|.",
      "打开|系统设置|，然后|通用|，然后|共享|。",
      "|システム設定|、|一般|、|共有|の順に開きます。",
      "|시스템 설정|, |일반|, |공유| 순서로 여세요.",
      "Open |Systeeminstellingen|, dan |Algemeen|, dan |Delen|.",
      "Откройте |Системные настройки|, затем |Основные|, затем |Общий доступ|.",
      "Відкрийте |Системні параметри|, потім |Загальні|, потім |Спільний доступ|.",
      "Abre |Definições do Sistema|, depois |Geral|, depois |Partilha|."],
    "Click the |i| button next to |Internet Sharing|.": [
      "Clique sur le bouton |i| à côté de |Partage Internet|.",
      "Klick auf die Taste |i| neben |Internetfreigabe|.",
      "Fai clic sul pulsante |i| accanto a |Condivisione Internet|.",
      "Haz clic en el botón |i| junto a |Compartir Internet|.",
      "Kliknij przycisk |i| obok |Udostępnianie Internetu|.",
      "点击 |i| 按钮，它在|互联网共享|旁边。",
      "|i| ボタンをクリックします。|インターネット共有|の横にあります。",
      "|i| 버튼을 클릭하세요. |인터넷 공유| 옆에 있습니다.",
      "Klik op de knop |i| naast |Internetdeling|.",
      "Нажмите кнопку |i| рядом с |Общий доступ к Интернету|.",
      "Натисніть кнопку |i| біля |Спільний інтернет|.",
      "Clica no botão |i| ao lado de |Partilha de Internet|."],
    "Under |Share your connection from|, choose how your Mac is online, such as Wi-Fi.": [
      "Sous |Partager votre connexion depuis|, choisis comment ton Mac est en ligne, par exemple le Wi-Fi.",
      "Wähl unter |Verbindung freigeben|, wie dein Mac online ist, etwa WLAN.",
      "Sotto |Condividi la tua connessione da|, scegli come il tuo Mac è online, per esempio Wi-Fi.",
      "En |Compartir conexión desde|, elige cómo está conectado tu Mac, por ejemplo Wi-Fi.",
      "W |Udostępniaj połączenie z| wybierz, jak twój Mac łączy się z siecią, na przykład Wi-Fi.",
      "在|共享以下来源的连接|下，选择你的 Mac 上网的方式，比如 Wi-Fi。",
      "|共有する接続経路|で、Macがオンラインになっている方法（Wi-Fiなど）を選びます。",
      "|연결 공유|에서 Mac이 온라인에 연결된 방법(예: Wi-Fi)을 고르세요.",
      "Kies onder |Deel je verbinding via| hoe je Mac online is, zoals wifi.",
      "В |Открыть общий доступ к подключению| выберите, как ваш Mac выходит в сеть, например Wi-Fi.",
      "У |Ділитися з’єднанням з| виберіть, як ваш Mac виходить у мережу, наприклад Wi-Fi.",
      "Em |Partilhar a ligação de|, escolhe como o teu Mac está online, por exemplo Wi-Fi."],
    "Under |To devices using|, turn on only the USB network that appeared when you plugged the MPC in.": [
      "Sous |Aux appareils via|, active seulement le réseau USB qui est apparu quand tu as branché le sampleur.",
      "Schalte unter |Mit Geräten über| nur das USB-Netzwerk ein, das beim Einstecken des MPC erschienen ist.",
      "Sotto |Ai dispositivi che utilizzano|, attiva solo la rete USB apparsa quando hai collegato l'MPC.",
      "En |Con los dispositivos que usen|, activa solo la red USB que apareció cuando enchufaste el MPC.",
      "W |Do urządzeń używających| włącz tylko sieć USB, która pojawiła się po podłączeniu MPC.",
      "在|共享给使用以下端口的设备|下，只打开插上 MPC 时出现的那个 USB 网络。",
      "|相手のデバイスが使用するポート|で、MPCをつないだときに現れたUSBネットワークだけをオンにします。",
      "|다음을 사용하는 기기|에서 MPC를 연결했을 때 나타난 USB 네트워크만 켜세요.",
      "Zet onder |Met apparaten via| alleen het USB-netwerk aan dat verscheen toen je de MPC aansloot.",
      "В |Для устройств, использующих| включите только сеть USB, появившуюся при подключении MPC.",
      "У |Для комп’ютерів, які використовують| увімкніть лише мережу USB, що з’явилася після підключення MPC.",
      "Em |Com dispositivos através de|, liga apenas a rede USB que apareceu quando ligaste a MPC."],
    "Click |Done|, then turn |Internet Sharing| on.": [
      "Clique sur |Terminé|, puis active |Partage Internet|.",
      "Klick auf |Fertig| und schalte dann |Internetfreigabe| ein.",
      "Fai clic su |Fine|, poi attiva |Condivisione Internet|.",
      "Haz clic en |OK|, y luego activa |Compartir Internet|.",
      "Kliknij |Gotowe|, potem włącz |Udostępnianie Internetu|.",
      "点击|完成|，然后打开|互联网共享|。",
      "|完了|をクリックして、|インターネット共有|をオンにします。",
      "|완료|를 클릭한 다음 |인터넷 공유|를 켜세요.",
      "Klik op |Gereed| en zet dan |Internetdeling| aan.",
      "Нажмите |Готово|, затем включите |Общий доступ к Интернету|.",
      "Натисніть |Готово|, потім увімкніть |Спільний інтернет|.",
      "Clica em |OK| e depois liga |Partilha de Internet|."],
    "Open |Network Connections|: press Windows+R, type |ncpa.cpl| and press Enter.": [
      "Ouvre |Connexions réseau| : appuie sur Windows+R, tape |ncpa.cpl| et appuie sur Entrée.",
      "Öffne |Netzwerkverbindungen|: Drück Windows+R, tipp |ncpa.cpl| und drück Enter.",
      "Apri |Connessioni di rete|: premi Windows+R, scrivi |ncpa.cpl| e premi Invio.",
      "Abre |Conexiones de red|: pulsa Windows+R, escribe |ncpa.cpl| y pulsa Intro.",
      "Otwórz |Połączenia sieciowe|: naciśnij Windows+R, wpisz |ncpa.cpl| i naciśnij Enter.",
      "打开|网络连接|：按 Windows+R，输入 |ncpa.cpl|，按 Enter。",
      "|ネットワーク接続|を開きます。Windows+Rを押して、|ncpa.cpl| と入力し、Enterを押します。",
      "|네트워크 연결|을 여세요. Windows+R을 누르고 |ncpa.cpl|을 입력한 다음 Enter를 누르세요.",
      "Open |Netwerkverbindingen|: druk op Windows+R, typ |ncpa.cpl| en druk op Enter.",
      "Откройте |Сетевые подключения|: нажмите Windows+R, введите |ncpa.cpl| и нажмите Enter.",
      "Відкрийте |Мережеві підключення|: натисніть Windows+R, введіть |ncpa.cpl| і натисніть Enter.",
      "Abre |Ligações de rede|: prime Windows+R, escreve |ncpa.cpl| e prime Enter."],
    "Right-click the connection your computer is online with, such as Wi-Fi, and choose |Properties|.": [
      "Fais un clic droit sur la connexion par laquelle ton ordinateur est en ligne, par exemple le Wi-Fi, et choisis |Propriétés|.",
      "Klick mit rechts auf die Verbindung, mit der dein Computer online ist, etwa WLAN, und wähl |Eigenschaften|.",
      "Fai clic destro sulla connessione con cui il computer è online, per esempio Wi-Fi, e scegli |Proprietà|.",
      "Haz clic derecho en la conexión con la que tu ordenador está en línea, por ejemplo Wi-Fi, y elige |Propiedades|.",
      "Kliknij prawym przyciskiem połączenie, przez które komputer jest w sieci, na przykład Wi-Fi, i wybierz |Właściwości|.",
      "右键点击电脑正在用来上网的连接，比如 Wi-Fi，选择|属性|。",
      "パソコンがオンラインに使っている接続（Wi-Fiなど）を右クリックして、|プロパティ|を選びます。",
      "컴퓨터가 온라인에 쓰는 연결(예: Wi-Fi)을 오른쪽 클릭하고 |속성|을 고르세요.",
      "Klik met rechts op de verbinding waarmee je computer online is, zoals wifi, en kies |Eigenschappen|.",
      "Щёлкните правой кнопкой по подключению, через которое компьютер в сети, например Wi-Fi, и выберите |Свойства|.",
      "Клацніть правою кнопкою по з’єднанню, через яке комп’ютер у мережі, наприклад Wi-Fi, і виберіть |Властивості|.",
      "Clica com o botão direito na ligação com que o computador está online, por exemplo Wi-Fi, e escolhe |Propriedades|."],
    "On the |Sharing| tab, tick |Allow other network users to connect through this computer's Internet connection| (sharing, not |Bridge Connections|).": [
      "Dans l'onglet |Partage|, coche |Autoriser d'autres utilisateurs du réseau à se connecter via la connexion Internet de cet ordinateur| (un partage, pas |Connexions de pont|).",
      "Setz auf dem Tab |Freigabe| den Haken bei |Anderen Benutzern im Netzwerk gestatten, diese Verbindung des Computers als Internetverbindung zu verwenden| (freigeben, nicht |Verbindungen überbrücken|).",
      "Nella scheda |Condivisione|, spunta |Consenti ad altri utenti in rete di collegarsi tramite la connessione Internet di questo computer| (condivisione, non |Connessioni con bridging|).",
      "En la pestaña |Uso compartido|, marca |Permitir que los usuarios de otras redes se conecten a través de la conexión a Internet de este equipo| (compartir, no |Conexiones de puente|).",
      "Na karcie |Udostępnianie| zaznacz |Zezwalaj innym użytkownikom sieci na łączenie się poprzez połączenie internetowe tego komputera| (udostępnianie, nie |Mostkuj połączenia|).",
      "在|共享|选项卡上，勾选|允许其他网络用户通过此计算机的 Internet 连接来连接|（是共享，不是|桥接|）。",
      "|共有|タブで、|ネットワークのほかのユーザーに、このコンピューターのインターネット接続をとおしての接続を許可する|にチェックを入れます（共有です。|ブリッジ接続|ではありません）。",
      "|공유| 탭에서 |다른 네트워크 사용자가 이 컴퓨터의 인터넷 연결을 통해 연결할 수 있도록 허용|에 체크하세요 (공유이며, |브리지 연결|이 아닙니다).",
      "Vink op het tabblad |Delen| |Andere netwerkgebruikers mogen via de internetverbinding van deze computer verbinding maken| aan (delen, niet |Verbindingen overbruggen|).",
      "На вкладке |Доступ| отметьте |Разрешить другим пользователям сети использовать подключение к Интернету данного компьютера| (общий доступ, а не |Сетевой мост|).",
      "На вкладці |Доступ| позначте |Дозволити іншим користувачам мережі використовувати підключення до Інтернету цього комп’ютера| (спільний доступ, а не |Мостове підключення|).",
      "No separador |Partilha|, marca |Permitir que outros utilizadores da rede se liguem através da ligação à Internet deste computador| (partilhar, não |Ligações de bridge|)."],
    "If it asks for a |Home networking connection|, choose only the USB network that appeared when you plugged the MPC in. Click |OK|.": [
      "S'il demande une |Connexion réseau domestique|, choisis seulement le réseau USB qui est apparu quand tu as branché le sampleur. Clique sur |OK|.",
      "Fragt es nach einer |Heimnetzwerkverbindung|, wähl nur das USB-Netzwerk, das beim Einstecken des MPC erschienen ist. Klick auf |OK|.",
      "Se chiede una |Connessione rete domestica|, scegli solo la rete USB apparsa quando hai collegato l'MPC. Fai clic su |OK|.",
      "Si pide una |Conexión de red doméstica|, elige solo la red USB que apareció cuando enchufaste el MPC. Haz clic en |Aceptar|.",
      "Jeśli pyta o |Połączenie sieci domowej|, wybierz tylko sieć USB, która pojawiła się po podłączeniu MPC. Kliknij |OK|.",
      "如果它要求选择|家庭网络连接|，只选插上 MPC 时出现的那个 USB 网络。点击|确定|。",
      "|ホーム ネットワーク接続|を聞かれたら、MPCをつないだときに現れたUSBネットワークだけを選びます。|OK|をクリックします。",
      "|홈 네트워킹 연결|을 물으면 MPC를 연결했을 때 나타난 USB 네트워크만 고르세요. |확인|을 클릭하세요.",
      "Vraagt het om een |Thuisnetwerkverbinding|, kies dan alleen het USB-netwerk dat verscheen toen je de MPC aansloot. Klik op |OK|.",
      "Если спросят про |Подключение домашней сети|, выберите только сеть USB, появившуюся при подключении MPC. Нажмите |ОК|.",
      "Якщо спитають про |Підключення домашньої мережі|, виберіть лише мережу USB, що з’явилася після підключення MPC. Натисніть |ОК|.",
      "Se pedir uma |Ligação de rede doméstica|, escolhe apenas a rede USB que apareceu quando ligaste a MPC. Clica em |OK|."],
    "Open your network settings and find the wired connection that appeared when you plugged the MPC in. |nm-connection-editor| shows it on most desktops.": [
      "Ouvre les réglages réseau et trouve la connexion filaire qui est apparue quand tu as branché le sampleur. |nm-connection-editor| la montre sur la plupart des bureaux.",
      "Öffne deine Netzwerkeinstellungen und finde die kabelgebundene Verbindung, die beim Einstecken des MPC erschienen ist. |nm-connection-editor| zeigt sie auf den meisten Desktops.",
      "Apri le impostazioni di rete e trova la connessione cablata apparsa quando hai collegato l'MPC. |nm-connection-editor| la mostra sulla maggior parte dei desktop.",
      "Abre los ajustes de red y busca la conexión por cable que apareció cuando enchufaste el MPC. |nm-connection-editor| la muestra en la mayoría de los escritorios.",
      "Otwórz ustawienia sieci i znajdź połączenie przewodowe, które pojawiło się po podłączeniu MPC. |nm-connection-editor| pokazuje je na większości pulpitów.",
      "打开网络设置，找到插上 MPC 时出现的有线连接。|nm-connection-editor| 在大多数桌面上能显示它。",
      "ネットワーク設定を開き、MPCをつないだときに現れた有線接続を探します。|nm-connection-editor| を使えば、多くのデスクトップで表示できます。",
      "네트워크 설정을 열고 MPC를 연결했을 때 나타난 유선 연결을 찾으세요. |nm-connection-editor|를 쓰면 대부분의 데스크톱에서 보입니다.",
      "Open je netwerkinstellingen en zoek de bekabelde verbinding die verscheen toen je de MPC aansloot. |nm-connection-editor| toont haar op de meeste desktops.",
      "Откройте настройки сети и найдите проводное подключение, появившееся при подключении MPC. |nm-connection-editor| показывает его на большинстве рабочих столов.",
      "Відкрийте параметри мережі й знайдіть дротове з’єднання, що з’явилося після підключення MPC. |nm-connection-editor| показує його на більшості стільниць.",
      "Abre as definições de rede e encontra a ligação com fios que apareceu quando ligaste a MPC. |nm-connection-editor| mostra-a na maioria dos ambientes."],
    "On its |IPv4| settings, set the method to |Shared to other computers| (not a bridge) and save.": [
      "Dans ses réglages |IPv4|, mets la méthode sur |Partagé avec d'autres ordinateurs| (pas un pont) et enregistre.",
      "Stell in ihren |IPv4|-Einstellungen die Methode auf |Gemeinsam mit anderen Rechnern| (keine Brücke) und sichere.",
      "Nelle sue impostazioni |IPv4|, metti il metodo su |Condiviso con altri computer| (non un bridge) e salva.",
      "En sus ajustes |IPv4|, pon el método en |Compartida con otros equipos| (no un puente) y guarda.",
      "W ustawieniach |IPv4| ustaw metodę na |Współdzielone z innymi komputerami| (nie mostek) i zapisz.",
      "在它的 |IPv4| 设置里，把方式设为|与其他计算机共享|（不是网桥），然后保存。",
      "その |IPv4| 設定で、方式を|他のコンピューターへ共有|（ブリッジではありません）にして保存します。",
      "그 연결의 |IPv4| 설정에서 방식을 |다른 컴퓨터와 공유|(브리지 아님)로 바꾸고 저장하세요.",
      "Zet in de |IPv4|-instellingen de methode op |Gedeeld met andere computers| (geen bridge) en sla op.",
      "В настройках |IPv4| задайте метод |Общий с другими компьютерами| (не мост) и сохраните.",
      "У параметрах |IPv4| задайте метод |Спільний з іншими комп’ютерами| (не міст) і збережіть.",
      "Nas suas definições |IPv4|, define o método como |Partilhado com outros computadores| (não uma bridge) e guarda."],
    "Turn that connection off and on again, or unplug the cable and plug it back in.": [
      "Coupe cette connexion et rallume-la, ou débranche le câble et rebranche-le.",
      "Schalte die Verbindung aus und wieder ein, oder zieh das Kabel ab und steck es wieder ein.",
      "Spegni e riaccendi quella connessione, oppure scollega il cavo e ricollegalo.",
      "Apaga y vuelve a encender esa conexión, o desenchufa el cable y vuelve a enchufarlo.",
      "Wyłącz i włącz to połączenie albo odłącz kabel i podłącz go z powrotem.",
      "把这个连接关掉再打开，或者拔掉线再插回去。",
      "その接続を一度オフにしてオンにするか、ケーブルを抜き差しします。",
      "그 연결을 껐다가 다시 켜거나, 케이블을 뽑았다가 다시 꽂으세요.",
      "Zet die verbinding uit en weer aan, of trek de kabel los en steek hem er weer in.",
      "Выключите и снова включите это подключение или выньте и вставьте кабель.",
      "Вимкніть і знову увімкніть це з’єднання або вийміть і вставте кабель.",
      "Desliga essa ligação e liga-a outra vez, ou desliga o cabo e volta a ligá-lo."],
    "Once sharing is on, your computer's address on the cable changes, and this page may stop answering. Open |perfectos.local| again.": [
      "Une fois le partage activé, l'adresse de ton ordinateur sur le câble change, et cette page peut ne plus répondre. Rouvre |perfectos.local|.",
      "Ist die Freigabe an, ändert sich die Adresse deines Computers am Kabel, und diese Seite antwortet vielleicht nicht mehr. Öffne |perfectos.local| noch einmal.",
      "Quando la condivisione è attiva, l'indirizzo del computer sul cavo cambia, e questa pagina può non rispondere più. Apri di nuovo |perfectos.local|.",
      "Cuando compartir está activado, la dirección de tu ordenador en el cable cambia, y esta página puede dejar de responder. Abre otra vez |perfectos.local|.",
      "Gdy udostępnianie działa, adres komputera na kablu się zmienia i ta strona może przestać odpowiadać. Otwórz ponownie |perfectos.local|.",
      "共享打开后，电脑在这条线上的地址会改变，这个页面可能不再响应。请重新打开 |perfectos.local|。",
      "共有をオンにすると、ケーブル上のパソコンのアドレスが変わり、このページが応答しなくなることがあります。もう一度 |perfectos.local| を開いてください。",
      "공유를 켜면 케이블에서 컴퓨터의 주소가 바뀌어 이 페이지가 응답하지 않을 수 있습니다. |perfectos.local|을 다시 여세요.",
      "Als delen aan staat, verandert het adres van je computer op de kabel, en deze pagina reageert misschien niet meer. Open |perfectos.local| opnieuw.",
      "Когда общий доступ включён, адрес компьютера на кабеле меняется, и эта страница может перестать отвечать. Откройте |perfectos.local| снова.",
      "Коли спільний доступ увімкнено, адреса комп’ютера на кабелі змінюється, і ця сторінка може перестати відповідати. Відкрийте |perfectos.local| знову.",
      "Com a partilha ligada, o endereço do computador no cabo muda, e esta página pode deixar de responder. Abre |perfectos.local| outra vez."],
    "Or use an iPhone with Personal Hotspot on, or a USB Ethernet adapter, in a powered USB hub on the MPC, with |USB HOST| set to |On| (Settings, SYSTEM).": [
      "Ou utilise un iPhone avec le Partage de connexion activé, ou un adaptateur Ethernet USB, dans un hub USB alimenté branché au sampleur, avec |HÔTE USB| sur |Oui| (Réglages, SYSTÈME).",
      "Oder nimm ein iPhone mit eingeschaltetem Persönlichem Hotspot oder einen USB-Ethernet-Adapter, in einem USB-Hub mit eigener Stromversorgung am MPC, mit |USB-HOST| auf |An| (Setup, SYSTEM).",
      "Oppure usa un iPhone con l'Hotspot personale attivo, o un adattatore Ethernet USB, in un hub USB alimentato collegato all'MPC, con |HOST USB| su |Sì| (Impost., SISTEMA).",
      "O usa un iPhone con Compartir Internet activado, o un adaptador Ethernet USB, en un hub USB con alimentación conectado al MPC, con |HOST USB| en |Sí| (Ajustes, SISTEMA).",
      "Możesz też użyć iPhone’a z włączonym Hotspotem osobistym albo adaptera USB Ethernet, w zasilanym hubie USB podłączonym do MPC, z |HOST USB| ustawionym na |Wł.| (Ustaw., SYSTEM).",
      "也可以用打开了“个人热点”的 iPhone，或者 USB 以太网适配器，插在 MPC 上带供电的 USB 集线器里，并把 |USB 主机| 设为 |开|（设置、系统）。",
      "または、「インターネット共有」をオンにしたiPhoneか、USBイーサネットアダプターを、MPCにつないだ電源付きUSBハブに差し、|USBホスト| を |オン| にします（設定、システム）。",
      "또는 개인용 핫스팟을 켠 iPhone이나 USB 이더넷 어댑터를 MPC에 연결한 전원 공급 USB 허브에 꽂고, |USB 호스트|를 |켬|으로 두세요 (설정, 시스템).",
      "Of gebruik een iPhone met Persoonlijke hotspot aan, of een USB-ethernetadapter, in een USB-hub met eigen voeding aan de MPC, met |USB-HOST| op |Aan| (Instell., SYSTEEM).",
      "Или возьмите iPhone с включённым режимом модема либо адаптер USB Ethernet, в USB-хабе с питанием, подключённом к MPC, и поставьте |USB-ХОСТ| на |Вкл| (Настр., СИСТЕМА).",
      "Або візьміть iPhone з увімкненою особистою точкою доступу чи адаптер USB Ethernet, в USB-хабі з живленням, підключеному до MPC, і поставте |USB-ХОСТ| на |Увімк.| (Налашт., СИСТЕМА).",
      "Ou usa um iPhone com o Hotspot pessoal ligado, ou um adaptador Ethernet USB, num hub USB com alimentação ligado à MPC, com |HOST USB| em |Sim| (Ajustes, SISTEMA)."],
    "Until then, this is the list as it was ~.": ["En attendant, voici la liste gardée (~).", "Bis dahin siehst du die gespeicherte Liste (~).", "Intanto, ecco la lista salvata (~).", "Mientras tanto, esta es la lista guardada (~).", "Na razie widzisz zapisaną listę (~).", "在此之前，这里显示已保存的列表（~）。", "それまでは、保存してあるリストを表示します（~）。", "그때까지는 저장된 목록을 보여 줍니다 (~).", "Tot dan zie je de bewaarde lijst (~).", "Пока показан сохранённый список (~).", "Поки показано збережений список (~).", "Até lá, esta é a lista guardada (~)."],
    "Until then, this is the catalog as it was ~.": ["En attendant, voici le catalogue gardé (~).", "Bis dahin siehst du den gespeicherten Katalog (~).", "Intanto, ecco il catalogo salvato (~).", "Mientras tanto, este es el catálogo guardado (~).", "Na razie widzisz zapisany katalog (~).", "在此之前，这里显示已保存的目录（~）。", "それまでは、保存してあるカタログを表示します（~）。", "그때까지는 저장된 카탈로그를 보여 줍니다 (~).", "Tot dan zie je de bewaarde catalogus (~).", "Пока показан сохранённый каталог (~).", "Поки показано збережений каталог (~).", "Até lá, este é o catálogo guardado (~)."],
    "Try again": ["Réessayer", "Noch einmal versuchen", "Riprova", "Reintentar", "Spróbuj ponownie", "重试", "もう一度試す", "다시 시도", "Opnieuw proberen", "Попробовать снова", "Спробувати знову", "Tentar outra vez"],
    "Trying…": ["Essai en cours…", "Wird versucht…", "Tentativo in corso…", "Intentando…", "Próbuję…", "正在重试…", "試しています…", "시도하는 중…", "Bezig met proberen…", "Пробуем…", "Пробуємо…", "A tentar…"],
    "Still no answer. Check the steps above, then try again.": ["Toujours pas de réponse. Vérifie les étapes ci-dessus, puis réessaie.", "Noch keine Antwort. Prüf die Schritte oben und versuch es noch einmal.", "Ancora nessuna risposta. Controlla i passi qui sopra, poi riprova.", "Sigue sin responder. Revisa los pasos de arriba y vuelve a intentarlo.", "Nadal brak odpowiedzi. Sprawdź kroki powyżej i spróbuj ponownie.", "仍然没有响应。检查上面的步骤，然后重试。", "まだ応答がありません。上の手順を確認して、もう一度試してください。", "아직 응답이 없습니다. 위의 단계를 확인하고 다시 시도하세요.", "Nog geen antwoord. Controleer de stappen hierboven en probeer het opnieuw.", "Ответа всё ещё нет. Проверьте шаги выше и попробуйте снова.", "Відповіді досі немає. Перевірте кроки вище й спробуйте знову.", "Ainda sem resposta. Verifica os passos acima e tenta outra vez."],

    // ---- The card away
    "The SD card is with your computer. Take it back on the MPC to install or remove plug-ins.": ["La carte SD est prêtée à ton ordinateur. Reprends-la sur le sampleur pour installer ou supprimer des plug-ins.", "Die SD-Karte ist an deinen Computer verliehen. Hol sie am MPC zurück, um Plug-ins zu installieren oder zu entfernen.", "La scheda SD è prestata al computer. Riprendila sull'MPC per installare o rimuovere plug-in.", "La tarjeta SD está prestada a tu ordenador. Recupérala en el MPC para instalar o quitar plug-ins.", "Karta SD jest udostępniona komputerowi. Odbierz ją na MPC, żeby instalować lub usuwać wtyczki.", "SD 卡正由电脑使用。在 MPC 上收回它，才能安装或删除插件。", "SDカードはパソコンが使用中です。プラグインをインストールまたは削除するには、MPCでカードを戻してください。", "SD 카드를 컴퓨터에서 사용 중입니다. 플러그인을 설치하거나 삭제하려면 MPC에서 카드를 되찾으세요.", "De SD-kaart is uitgeleend aan je computer. Haal haar op de MPC terug om plug-ins te installeren of te verwijderen.", "SD-карта передана компьютеру. Верните её на MPC, чтобы устанавливать или удалять плагины.", "SD-карту передано комп’ютеру. Поверніть її на MPC, щоб встановлювати чи видаляти плагіни.", "O cartão SD está emprestado ao computador. Recupera-o na MPC para instalar ou remover plug-ins."],
    "The SD card is with your computer. Take it back on the MPC to install or remove modules.": ["La carte SD est prêtée à ton ordinateur. Reprends-la sur le sampleur pour installer ou supprimer des modules.", "Die SD-Karte ist an deinen Computer verliehen. Hol sie am MPC zurück, um Module zu installieren oder zu entfernen.", "La scheda SD è prestata al computer. Riprendila sull'MPC per installare o rimuovere moduli.", "La tarjeta SD está prestada a tu ordenador. Recupérala en el MPC para instalar o quitar módulos.", "Karta SD jest udostępniona komputerowi. Odbierz ją na MPC, żeby instalować lub usuwać moduły.", "SD 卡正由电脑使用。在 MPC 上收回它，才能安装或删除模块。", "SDカードはパソコンが使用中です。モジュールをインストールまたは削除するには、MPCでカードを戻してください。", "SD 카드를 컴퓨터에서 사용 중입니다. 모듈을 설치하거나 삭제하려면 MPC에서 카드를 되찾으세요.", "De SD-kaart is uitgeleend aan je computer. Haal haar op de MPC terug om modules te installeren of te verwijderen.", "SD-карта передана компьютеру. Верните её на MPC, чтобы устанавливать или удалять модули.", "SD-карту передано комп’ютеру. Поверніть її на MPC, щоб встановлювати чи видаляти модулі.", "O cartão SD está emprestado ao computador. Recupera-o na MPC para instalar ou remover módulos."],
    "No SD card in the MPC. Plug-ins are kept on the card: put one in to install them.": ["Pas de carte SD dans le sampleur. Les plug-ins sont gardés sur la carte : mets-en une pour les installer.", "Keine SD-Karte im MPC. Plug-ins liegen auf der Karte: Steck eine ein, um sie zu installieren.", "Nessuna scheda SD nell'MPC. I plug-in si tengono sulla scheda: inseriscine una per installarli.", "No hay tarjeta SD en el MPC. Los plug-ins se guardan en la tarjeta: pon una para instalarlos.", "Brak karty SD w MPC. Wtyczki są trzymane na karcie: włóż ją, żeby je instalować.", "MPC 中没有 SD 卡。插件保存在卡上：插入一张卡才能安装。", "MPCにSDカードがありません。プラグインはカードに保存されます。インストールするにはカードを入れてください。", "MPC에 SD 카드가 없습니다. 플러그인은 카드에 보관됩니다. 설치하려면 카드를 넣으세요.", "Geen SD-kaart in de MPC. Plug-ins staan op de kaart: steek er een in om ze te installeren.", "В MPC нет SD-карты. Плагины хранятся на карте: вставьте её, чтобы их установить.", "У MPC немає SD-карти. Плагіни зберігаються на карті: вставте її, щоб їх встановити.", "Não há cartão SD na MPC. Os plug-ins ficam no cartão: põe um para os instalar."],
    "No SD card in the MPC. Modules are kept on the card: put one in to install them.": ["Pas de carte SD dans le sampleur. Les modules sont gardés sur la carte : mets-en une pour les installer.", "Keine SD-Karte im MPC. Module liegen auf der Karte: Steck eine ein, um sie zu installieren.", "Nessuna scheda SD nell'MPC. I moduli si tengono sulla scheda: inseriscine una per installarli.", "No hay tarjeta SD en el MPC. Los módulos se guardan en la tarjeta: pon una para instalarlos.", "Brak karty SD w MPC. Moduły są trzymane na karcie: włóż ją, żeby je instalować.", "MPC 中没有 SD 卡。模块保存在卡上：插入一张卡才能安装。", "MPCにSDカードがありません。モジュールはカードに保存されます。インストールするにはカードを入れてください。", "MPC에 SD 카드가 없습니다. 모듈은 카드에 보관됩니다. 설치하려면 카드를 넣으세요.", "Geen SD-kaart in de MPC. Modules staan op de kaart: steek er een in om ze te installeren.", "В MPC нет SD-карты. Модули хранятся на карте: вставьте её, чтобы их установить.", "У MPC немає SD-карти. Модулі зберігаються на карті: вставте її, щоб їх встановити.", "Não há cartão SD na MPC. Os módulos ficam no cartão: põe um para os instalar."],

    // ---- A job, what waits after it, and the last one's result
    "Finding the latest *": ["Recherche de la dernière version : *", "Neueste Version wird gesucht: *", "Ricerca dell'ultima versione: *", "Buscando la última versión: *", "Szukanie najnowszej wersji: *", "正在查找最新版本：*", "最新バージョンを検索中: *", "최신 버전 찾는 중: *", "Nieuwste versie zoeken: *", "Поиск последней версии: *", "Пошук останньої версії: *", "A procurar a última versão: *"],
    "Downloading *": ["Téléchargement : *", "Wird heruntergeladen: *", "Scaricamento: *", "Descargando: *", "Pobieranie: *", "正在下载：*", "ダウンロード中: *", "다운로드 중: *", "Downloaden: *", "Скачивание: *", "Завантаження: *", "A transferir: *"],
    "Installing *": ["Installation : *", "Wird installiert: *", "Installazione: *", "Instalando: *", "Instalowanie: *", "正在安装：*", "インストール中: *", "설치 중: *", "Installeren: *", "Установка: *", "Встановлення: *", "A instalar: *"],
    "Updating *": ["Mise à jour : *", "Wird aktualisiert: *", "Aggiornamento: *", "Actualizando: *", "Aktualizowanie: *", "正在更新：*", "アップデート中: *", "업데이트 중: *", "Bijwerken: *", "Обновление: *", "Оновлення: *", "A atualizar: *"],
    "Updating plug-ins": ["Mise à jour des plug-ins", "Plug-ins werden aktualisiert", "Aggiornamento dei plug-in", "Actualizando los plug-ins", "Aktualizowanie wtyczek", "正在更新插件", "プラグインをアップデート中", "플러그인 업데이트 중", "Plug-ins bijwerken", "Обновление плагинов", "Оновлення плагінів", "A atualizar os plug-ins"],
    "Updating modules": ["Mise à jour des modules", "Module werden aktualisiert", "Aggiornamento dei moduli", "Actualizando los módulos", "Aktualizowanie modułów", "正在更新模块", "モジュールをアップデート中", "모듈 업데이트 중", "Modules bijwerken", "Обновление модулей", "Оновлення модулів", "A atualizar os módulos"],
    "Removing *": ["Suppression : *", "Wird entfernt: *", "Rimozione: *", "Quitando: *", "Usuwanie: *", "正在删除：*", "削除中: *", "삭제 중: *", "Verwijderen: *", "Удаление: *", "Видалення: *", "A remover: *"],
    "Saving a setting of *": ["Enregistrement d'un réglage : *", "Einstellung wird gesichert: *", "Salvataggio di un'impostazione: *", "Guardando un ajuste: *", "Zapisywanie ustawienia: *", "正在保存设置：*", "設定を保存中: *", "설정 저장 중: *", "Instelling opslaan: *", "Сохранение настройки: *", "Збереження налаштування: *", "A guardar uma definição: *"],
    "Getting ready": ["Préparation", "Wird vorbereitet", "Preparazione", "Preparando", "Przygotowanie", "正在准备", "準備中", "준비 중", "Voorbereiden", "Подготовка", "Підготовка", "A preparar"],
    "# of # MB": ["# sur # Mo", "# von # MB", "# di # MB", "# de # MB", "# z # MB", "# / # MB", "# / # MB", "# / # MB", "# van # MB", "# из # МБ", "# з # МБ", "# de # MB"],
    "Then: ~": ["Ensuite : ~", "Danach: ~", "Poi: ~", "Después: ~", "Potem: ~", "接下来：~", "次: ~", "다음: ~", "Daarna: ~", "Затем: ~", "Потім: ~", "Depois: ~"],
    "Then: ~ and # more": ["Ensuite : ~ et # de plus", "Danach: ~ und # weitere", "Poi: ~ e altri #", "Después: ~ y # más", "Potem: ~ i jeszcze #", "接下来：~，还有 # 项", "次: ~、ほか#件", "다음: ~ 외 #개", "Daarna: ~ en nog #", "Затем: ~ и ещё #", "Потім: ~ і ще #", "Depois: ~ e mais #"],
    "install *": ["installer *", "* installieren", "installa *", "instalar *", "instalacja *", "安装 *", "*をインストール", "* 설치", "* installeren", "установить *", "встановити *", "instalar *"],
    "remove *": ["supprimer *", "* entfernen", "rimuovi *", "quitar *", "usunięcie *", "删除 *", "*を削除", "* 삭제", "* verwijderen", "удалить *", "видалити *", "remover *"],
    "update all": ["tout mettre à jour", "alle aktualisieren", "aggiorna tutto", "actualizar todo", "aktualizacja wszystkich", "全部更新", "すべてアップデート", "모두 업데이트", "alles bijwerken", "обновить все", "оновити все", "atualizar tudo"],
    "check the list": ["vérifier la liste", "Liste prüfen", "controlla la lista", "comprobar la lista", "sprawdzenie listy", "检查列表", "リストを確認", "목록 확인", "lijst controleren", "проверить список", "перевірити список", "verificar a lista"],
    "check the catalog": ["vérifier le catalogue", "Katalog prüfen", "controlla il catalogo", "comprobar el catálogo", "sprawdzenie katalogu", "检查目录", "カタログを確認", "카탈로그 확인", "catalogus controleren", "проверить каталог", "перевірити каталог", "verificar o catálogo"],
    "save a setting of *": ["enregistrer un réglage de *", "Einstellung von * sichern", "salva un'impostazione di *", "guardar un ajuste de *", "zapis ustawienia *", "保存 * 的设置", "*の設定を保存", "* 설정 저장", "instelling van * opslaan", "сохранить настройку *", "зберегти налаштування *", "guardar uma definição de *"],
    "Installed *.": ["Installé : *.", "Installiert: *.", "Installato: *.", "Instalado: *.", "Zainstalowano: *.", "已安装：*。", "インストールしました: *。", "설치됨: *.", "Geïnstalleerd: *.", "Установлено: *.", "Встановлено: *.", "Instalado: *."],
    "Installed * from the file.": ["Installé depuis le fichier : *.", "Aus der Datei installiert: *.", "Installato dal file: *.", "Instalado desde el archivo: *.", "Zainstalowano z pliku: *.", "已从文件安装：*。", "ファイルからインストールしました: *。", "파일에서 설치됨: *.", "Vanuit het bestand geïnstalleerd: *.", "Установлено из файла: *.", "Встановлено з файлу: *.", "Instalado a partir do ficheiro: *."],
    "Removed *.": ["Supprimé : *.", "Entfernt: *.", "Rimosso: *.", "Quitado: *.", "Usunięto: *.", "已删除：*。", "削除しました: *。", "삭제됨: *.", "Verwijderd: *.", "Удалено: *.", "Видалено: *.", "Removido: *."],
    "Plug-ins updated.": ["Plug-ins mis à jour.", "Plug-ins aktualisiert.", "Plug-in aggiornati.", "Plug-ins actualizados.", "Wtyczki zaktualizowane.", "插件已更新。", "プラグインをアップデートしました。", "플러그인이 업데이트되었습니다.", "Plug-ins bijgewerkt.", "Плагины обновлены.", "Плагіни оновлено.", "Plug-ins atualizados."],
    "Modules updated.": ["Modules mis à jour.", "Module aktualisiert.", "Moduli aggiornati.", "Módulos actualizados.", "Moduły zaktualizowane.", "模块已更新。", "モジュールをアップデートしました。", "모듈이 업데이트되었습니다.", "Modules bijgewerkt.", "Модули обновлены.", "Модулі оновлено.", "Módulos atualizados."],
    "Not installed: *.": ["Pas installé : *.", "Nicht installiert: *.", "Non installato: *.", "No instalado: *.", "Nie zainstalowano: *.", "未安装：*。", "インストールできませんでした: *。", "설치하지 못했습니다: *.", "Niet geïnstalleerd: *.", "Не установлено: *.", "Не встановлено: *.", "Não instalado: *."],
    "Not removed: *.": ["Pas supprimé : *.", "Nicht entfernt: *.", "Non rimosso: *.", "No quitado: *.", "Nie usunięto: *.", "未删除：*。", "削除できませんでした: *。", "삭제하지 못했습니다: *.", "Niet verwijderd: *.", "Не удалено: *.", "Не видалено: *.", "Não removido: *."],
    "Not saved: *.": ["Pas enregistré : *.", "Nicht gesichert: *.", "Non salvato: *.", "No guardado: *.", "Nie zapisano: *.", "未保存：*。", "保存できませんでした: *。", "저장하지 못했습니다: *.", "Niet opgeslagen: *.", "Не сохранено: *.", "Не збережено: *.", "Não guardado: *."],
    "Not everything was updated.": ["Tout n'a pas été mis à jour.", "Nicht alles wurde aktualisiert.", "Non tutto è stato aggiornato.", "No se ha actualizado todo.", "Nie wszystko zaktualizowano.", "没有全部更新。", "アップデートできなかったものがあります。", "일부는 업데이트하지 못했습니다.", "Niet alles is bijgewerkt.", "Обновлено не всё.", "Оновлено не все.", "Nem tudo foi atualizado."],
    "@note-words *: * saved": ["* : * enregistré", "*: * gesichert", "*: * salvato", "*: * guardado", "*: * – zapisano", "*：* 已保存", "*: * を保存しました", "*: * 저장됨", "*: * opgeslagen", "*: * – сохранено", "*: * – збережено", "*: * guardado"],
    "@note-words *: * cleared": ["* : * effacé", "*: * gelöscht", "*: * cancellato", "*: * borrado", "*: * – wyczyszczono", "*：* 已清除", "*: * を消去しました", "*: * 지워짐", "*: * gewist", "*: * – стёрто", "*: * – стерто", "*: * apagado"],
    "* uses it from the next time it is loaded.": ["* l'utilise dès son prochain chargement.", "* nutzt es, sobald es das nächste Mal geladen wird.", "* lo usa dalla prossima volta che viene caricato.", "* lo usa la próxima vez que se cargue.", "* użyje tego przy następnym wczytaniu.", "* 下次加载时会使用它。", "*は次に読み込んだときから使います。", "*: 다음에 불러올 때부터 사용합니다.", "* gebruikt het zodra het opnieuw wordt geladen.", "* использует это при следующей загрузке.", "* використає це під час наступного завантаження.", "* usa-o a partir da próxima vez que for carregado."],
    "Dismiss": ["Fermer", "Schließen", "Chiudi", "Cerrar", "Zamknij", "关闭", "閉じる", "닫기", "Sluiten", "Закрыть", "Закрити", "Fechar"],

    // ---- The kinds, the search
    "Show": ["Afficher", "Anzeigen", "Mostra", "Mostrar", "Pokaż", "显示", "表示", "표시", "Tonen", "Показать", "Показати", "Mostrar"],
    "All": ["Tous", "Alle", "Tutti", "Todos", "Wszystkie", "全部", "すべて", "전체", "Alle", "Все", "Усі", "Todos"],
    "Instruments": ["Instruments", "Instrumente", "Strumenti", "Instrumentos", "Instrumenty", "乐器", "インストゥルメント", "악기", "Instrumenten", "Инструменты", "Інструменти", "Instrumentos"],
    "Instrument": ["Instrument", "Instrument", "Strumento", "Instrumento", "Instrument", "乐器", "インストゥルメント", "악기", "Instrument", "Инструмент", "Інструмент", "Instrumento"],
    "Effects": ["Effets", "Effekte", "Effetti", "Efectos", "Efekty", "效果", "エフェクト", "이펙트", "Effecten", "Эффекты", "Ефекти", "Efeitos"],
    "Effect": ["Effet", "Effekt", "Effetto", "Efecto", "Efekt", "效果", "エフェクト", "이펙트", "Effect", "Эффект", "Ефект", "Efeito"],
    "Synths": ["Synthés", "Synths", "Sintetizzatori", "Sintetizadores", "Syntezatory", "合成器", "シンセ", "신스", "Synths", "Синты", "Синти", "Sintetizadores"],
    "Audio FX": ["Audio FX", "Audio FX", "Audio FX", "Audio FX", "Audio FX", "音频 FX", "オーディオFX", "오디오 FX", "Audio FX", "Аудио FX", "Аудіо FX", "Audio FX"],
    "@dd Audio FX, *": ["Audio FX, *", "Audio FX, *", "Audio FX, *", "Audio FX, *", "Audio FX, *", "音频 FX，*", "オーディオFX、*", "오디오 FX, *", "Audio FX, *", "Аудио FX, *", "Аудіо FX, *", "Audio FX, *"],
    "@dd Synths, *": ["Synthés, *", "Synths, *", "Sintetizzatori, *", "Sintetizadores, *", "Syntezatory, *", "合成器，*", "シンセ、*", "신스, *", "Synths, *", "Синты, *", "Синти, *", "Sintetizadores, *"],
    "Installed": ["Installés", "Installiert", "Installati", "Instalados", "Zainstalowane", "已安装", "インストール済み", "설치됨", "Geïnstalleerd", "Установленные", "Встановлені", "Instalados"],
    "Updates": ["Mises à jour", "Updates", "Aggiornamenti", "Actualizaciones", "Aktualizacje", "更新", "アップデート", "업데이트", "Updates", "Обновления", "Оновлення", "Atualizações"],
    "Other": ["Autres", "Andere", "Altri", "Otros", "Inne", "其他", "その他", "기타", "Overige", "Другие", "Інші", "Outros"],
    "Move only": ["Move seulement", "Nur für Move", "Solo su Move", "Solo en Move", "Tylko na Move", "仅限 Move", "Move専用", "Move 전용", "Alleen op Move", "Только для Move", "Лише для Move", "Só no Move"],
    "Search by name, author or sound": ["Cherche un nom, un auteur ou un son", "Nach Name, Autor oder Klang suchen", "Cerca per nome, autore o suono", "Busca por nombre, autor o sonido", "Szukaj po nazwie, autorze lub brzmieniu", "按名称、作者或声音搜索", "名前、作者、音で検索", "이름, 만든 사람, 소리로 검색", "Zoek op naam, maker of klank", "Поиск по имени, автору или звуку", "Пошук за назвою, автором чи звуком", "Pesquisa por nome, autor ou som"],
    "Search plug-ins": ["Chercher des plug-ins", "Plug-ins suchen", "Cerca plug-in", "Buscar plug-ins", "Szukaj wtyczek", "搜索插件", "プラグインを検索", "플러그인 검색", "Plug-ins zoeken", "Поиск плагинов", "Пошук плагінів", "Pesquisar plug-ins"],
    "Search modules": ["Chercher des modules", "Module suchen", "Cerca moduli", "Buscar módulos", "Szukaj modułów", "搜索模块", "モジュールを検索", "모듈 검색", "Modules zoeken", "Поиск модулей", "Пошук модулів", "Pesquisar módulos"],
    "Update all": ["Tout mettre à jour", "Alle aktualisieren", "Aggiorna tutto", "Actualizar todo", "Aktualizuj wszystkie", "全部更新", "すべてアップデート", "모두 업데이트", "Alles bijwerken", "Обновить все", "Оновити все", "Atualizar tudo"],
    "Update all (#)": ["Tout mettre à jour (#)", "Alle aktualisieren (#)", "Aggiorna tutto (#)", "Actualizar todo (#)", "Aktualizuj wszystkie (#)", "全部更新 (#)", "すべてアップデート (#)", "모두 업데이트 (#)", "Alles bijwerken (#)", "Обновить все (#)", "Оновити все (#)", "Atualizar tudo (#)"],
    "Kind of sound": ["Type de son", "Klangart", "Tipo di suono", "Tipo de sonido", "Rodzaj brzmienia", "声音类型", "音の種類", "소리 종류", "Soort klank", "Тип звука", "Тип звуку", "Tipo de som"],
    "Every kind": ["Tous les types", "Alle Arten", "Tutti i tipi", "Todos los tipos", "Wszystkie rodzaje", "所有类型", "すべての種類", "모든 종류", "Alle soorten", "Все типы", "Усі типи", "Todos os tipos"],
    "These run only on Ableton Move, where Schwung has screens of its own: listed here, not installed.": ["Ceux-ci ne marchent que sur l'Ableton Move, où Schwung a ses propres écrans : ils sont dans la liste, mais ne s'installent pas.", "Diese laufen nur auf dem Ableton Move, wo Schwung eigene Bildschirme hat: Sie stehen in der Liste, werden aber nicht installiert.", "Questi girano solo su Ableton Move, dove Schwung ha schermate proprie: sono nella lista, ma non si installano.", "Estos solo funcionan en Ableton Move, donde Schwung tiene sus propias pantallas: están en la lista, pero no se instalan.", "Te działają tylko na Ableton Move, gdzie Schwung ma własne ekrany: są na liście, ale się nie instalują.", "这些只能在 Ableton Move 上运行，Schwung 在那里有自己的界面：这里只列出，不能安装。", "これらはAbleton Moveでしか動きません。MoveではSchwungが専用の画面を持っています。リストには出ますが、インストールはできません。", "이 모듈들은 Schwung의 전용 화면이 있는 Ableton Move에서만 돌아갑니다. 목록에만 있고 설치되지 않습니다.", "Deze draaien alleen op de Ableton Move, waar Schwung eigen schermen heeft: ze staan in de lijst, maar worden niet geïnstalleerd.", "Они работают только на Ableton Move, где у Schwung свои экраны: они есть в списке, но не устанавливаются.", "Вони працюють лише на Ableton Move, де Schwung має власні екрани: вони є в списку, але не встановлюються.", "Estes só correm no Ableton Move, onde a Schwung tem ecrãs próprios: estão na lista, mas não se instalam."],
    "Nothing matches “*”.": ["Aucun résultat pour « * ».", "Nichts gefunden für „*“.", "Nessun risultato per “*”.", "No hay resultados para «*».", "Brak wyników dla „*”.", "没有找到“*”。", "「*」に合うものはありません。", "“*”에 맞는 것이 없습니다.", "Niets gevonden voor “*”.", "Ничего не найдено: «*».", "Нічого не знайдено: «*».", "Nada encontrado para “*”."],
    "What is installed is on the SD card: it shows once the card is back.": ["Ce qui est installé est sur la carte SD : tu le verras quand la carte sera de retour.", "Was installiert ist, liegt auf der SD-Karte: Du siehst es, sobald die Karte zurück ist.", "Ciò che è installato è sulla scheda SD: lo vedi quando la scheda torna.", "Lo instalado está en la tarjeta SD: lo verás cuando vuelva la tarjeta.", "To, co zainstalowane, jest na karcie SD: zobaczysz to, gdy karta wróci.", "已安装的内容在 SD 卡上：卡回来后就会显示。", "インストール済みのものはSDカードにあります。カードが戻ると表示されます。", "설치된 것은 SD 카드에 있습니다. 카드가 돌아오면 보입니다.", "Wat geïnstalleerd is, staat op de SD-kaart: je ziet het zodra de kaart terug is.", "Установленное хранится на SD-карте: оно появится, когда карта вернётся.", "Встановлене зберігається на SD-карті: воно з’явиться, коли карта повернеться.", "O que está instalado está no cartão SD: aparece quando o cartão voltar."],
    "Every installed plug-in is up to date.": ["Tous les plug-ins installés sont à jour.", "Alle installierten Plug-ins sind aktuell.", "Tutti i plug-in installati sono aggiornati.", "Todos los plug-ins instalados están al día.", "Wszystkie zainstalowane wtyczki są aktualne.", "已安装的插件都是最新的。", "インストール済みのプラグインはすべて最新です。", "설치된 플러그인이 모두 최신입니다.", "Alle geïnstalleerde plug-ins zijn actueel.", "Все установленные плагины актуальны.", "Усі встановлені плагіни актуальні.", "Todos os plug-ins instalados estão atualizados."],
    "Every installed module is up to date.": ["Tous les modules installés sont à jour.", "Alle installierten Module sind aktuell.", "Tutti i moduli installati sono aggiornati.", "Todos los módulos instalados están al día.", "Wszystkie zainstalowane moduły są aktualne.", "已安装的模块都是最新的。", "インストール済みのモジュールはすべて最新です。", "설치된 모듈이 모두 최신입니다.", "Alle geïnstalleerde modules zijn actueel.", "Все установленные модули актуальны.", "Усі встановлені модулі актуальні.", "Todos os módulos instalados estão atualizados."],
    "No plug-ins installed yet.": ["Aucun plug-in installé pour l'instant.", "Noch keine Plug-ins installiert.", "Ancora nessun plug-in installato.", "Todavía no hay plug-ins instalados.", "Nie ma jeszcze zainstalowanych wtyczek.", "还没有安装插件。", "インストール済みのプラグインはまだありません。", "아직 설치된 플러그인이 없습니다.", "Nog geen plug-ins geïnstalleerd.", "Установленных плагинов пока нет.", "Встановлених плагінів поки немає.", "Ainda não há plug-ins instalados."],
    "No modules installed yet.": ["Aucun module installé pour l'instant.", "Noch keine Module installiert.", "Ancora nessun modulo installato.", "Todavía no hay módulos instalados.", "Nie ma jeszcze zainstalowanych modułów.", "还没有安装模块。", "インストール済みのモジュールはまだありません。", "아직 설치된 모듈이 없습니다.", "Nog geen modules geïnstalleerd.", "Установленных модулей пока нет.", "Встановлених модулів поки немає.", "Ainda não há módulos instalados."],
    "Nothing here yet.": ["Rien ici pour l'instant.", "Hier ist noch nichts.", "Ancora niente qui.", "Todavía no hay nada aquí.", "Na razie nic tu nie ma.", "这里还没有内容。", "ここにはまだ何もありません。", "아직 아무것도 없습니다.", "Hier is nog niets.", "Здесь пока ничего нет.", "Тут поки нічого немає.", "Ainda não há nada aqui."],

    // ---- One plug-in or module: its buttons, its state, its details
    "Details": ["Détails", "Details", "Dettagli", "Detalles", "Szczegóły", "详情", "詳細", "자세히", "Details", "Подробнее", "Докладніше", "Detalhes"],
    "Install": ["Installer", "Installieren", "Installa", "Instalar", "Zainstaluj", "安装", "インストール", "설치", "Installeren", "Установить", "Встановити", "Instalar"],
    "Install again": ["Réinstaller", "Neu installieren", "Installa di nuovo", "Instalar otra vez", "Zainstaluj ponownie", "重新安装", "もう一度インストール", "다시 설치", "Opnieuw installeren", "Установить снова", "Встановити знову", "Instalar outra vez"],
    "Update": ["Mettre à jour", "Aktualisieren", "Aggiorna", "Actualizar", "Aktualizuj", "更新", "アップデート", "업데이트", "Bijwerken", "Обновить", "Оновити", "Atualizar"],
    "Remove": ["Supprimer", "Entfernen", "Rimuovi", "Quitar", "Usuń", "删除", "削除", "삭제", "Verwijderen", "Удалить", "Видалити", "Remover"],
    "Keep": ["Garder", "Behalten", "Tieni", "Conservar", "Zostaw", "保留", "残す", "유지", "Behouden", "Оставить", "Залишити", "Manter"],
    "Remove * from the card?": ["Supprimer * de la carte ?", "* von der Karte entfernen?", "Rimuovere * dalla scheda?", "¿Quitar * de la tarjeta?", "Usunąć * z karty?", "从卡上删除 *？", "*をカードから削除しますか？", "*: 카드에서 삭제할까요?", "* van de kaart verwijderen?", "Удалить * с карты?", "Видалити * з карти?", "Remover * do cartão?"],
    "You can install it again.": ["Tu pourras le réinstaller.", "Du kannst es wieder installieren.", "Puoi installarlo di nuovo.", "Puedes instalarlo otra vez.", "Możesz zainstalować ją ponownie.", "你可以重新安装它。", "あとでもう一度インストールできます。", "나중에 다시 설치할 수 있습니다.", "Je kunt hem opnieuw installeren.", "Его можно установить снова.", "Його можна встановити знову.", "Podes instalá-lo outra vez."],
    "Files you added stay.": ["Les fichiers que tu as ajoutés restent.", "Dateien, die du hinzugefügt hast, bleiben.", "I file che hai aggiunto restano.", "Los archivos que añadiste se quedan.", "Dodane przez ciebie pliki zostają.", "你添加的文件会保留。", "自分で追加したファイルは残ります。", "직접 넣은 파일은 남습니다.", "Bestanden die je hebt toegevoegd, blijven.", "Добавленные вами файлы останутся.", "Додані вами файли залишаться.", "Os ficheiros que juntaste ficam."],
    "Files you added go too.": ["Les fichiers que tu as ajoutés partent aussi.", "Dateien, die du hinzugefügt hast, gehen mit.", "Anche i file che hai aggiunto vengono rimossi.", "Los archivos que añadiste también se quitan.", "Dodane przez ciebie pliki też znikną.", "你添加的文件也会删除。", "自分で追加したファイルも削除されます。", "직접 넣은 파일도 삭제됩니다.", "Bestanden die je hebt toegevoegd, gaan ook weg.", "Добавленные вами файлы тоже удалятся.", "Додані вами файли теж видаляться.", "Os ficheiros que juntaste também saem."],
    "Starting": ["Démarrage", "Startet", "Avvio", "Empezando", "Początek", "正在开始", "開始中", "시작 중", "Start", "Начинаем", "Починаємо", "A começar"],
    "Downloading": ["Téléchargement", "Wird geladen", "Scaricamento", "Descargando", "Pobieranie", "正在下载", "ダウンロード中", "다운로드 중", "Downloaden", "Скачивание", "Завантаження", "A transferir"],
    "Installing": ["Installation", "Wird installiert", "Installazione", "Instalando", "Instalowanie", "正在安装", "インストール中", "설치 중", "Installeren", "Установка", "Встановлення", "A instalar"],
    "Removing": ["Suppression", "Wird entfernt", "Rimozione", "Quitando", "Usuwanie", "正在删除", "削除中", "삭제 중", "Verwijderen", "Удаление", "Видалення", "A remover"],
    "Working": ["En cours", "Läuft", "In corso", "En curso", "W toku", "进行中", "処理中", "진행 중", "Bezig", "Выполняется", "Виконується", "Em curso"],
    "Removing next": ["Bientôt supprimé", "Wird als Nächstes entfernt", "Rimozione in attesa", "Se quitará después", "Czeka na usunięcie", "等待删除", "削除待ち", "삭제 대기 중", "Wordt straks verwijderd", "Ждёт удаления", "Чекає на видалення", "Remoção em espera"],
    "Queued": ["En attente", "Wartet", "In attesa", "En espera", "Czeka", "排队中", "順番待ち", "대기 중", "In de wachtrij", "В очереди", "У черзі", "Em espera"],
    "@chip Update": ["Mise à jour", "Update", "Aggiornamento", "Actualización", "Aktualizacja", "有更新", "アップデートあり", "업데이트 있음", "Update", "Обновление", "Оновлення", "Atualização"],
    "@chip Installed": ["Installé", "Installiert", "Installato", "Instalado", "Zainstalowano", "已安装", "インストール済み", "설치됨", "Geïnstalleerd", "Установлено", "Встановлено", "Instalado"],
    "From a file": ["Depuis un fichier", "Aus einer Datei", "Da un file", "Desde un archivo", "Z pliku", "来自文件", "ファイルから", "파일에서", "Uit een bestand", "Из файла", "З файлу", "De um ficheiro"],
    "Can't run here": ["Ne marche pas ici", "Läuft hier nicht", "Non gira qui", "No funciona aquí", "Tu nie działa", "无法在此运行", "ここでは動きません", "여기서는 안 됩니다", "Werkt hier niet", "Здесь не работает", "Тут не працює", "Não corre aqui"],
    "@ver * out": ["* disponible", "* verfügbar", "* disponibile", "* disponible", "* dostępna", "* 可用", "*が出ています", "* 나옴", "* beschikbaar", "доступна *", "доступна *", "* disponível"],
    "Files you can add:": ["Fichiers que tu peux ajouter :", "Dateien, die du hinzufügen kannst:", "File che puoi aggiungere:", "Archivos que puedes añadir:", "Pliki, które możesz dodać:", "可以添加的文件：", "追加できるファイル:", "추가할 수 있는 파일:", "Bestanden die je kunt toevoegen:", "Файлы, которые можно добавить:", "Файли, які можна додати:", "Ficheiros que podes juntar:"],
    "Needs files of your own:": ["A besoin de fichiers à toi :", "Braucht eigene Dateien von dir:", "Ha bisogno di file tuoi:", "Necesita archivos tuyos:", "Potrzebuje twoich plików:", "需要你自己的文件：", "自分で用意するファイル:", "직접 준비할 파일:", "Heeft eigen bestanden van jou nodig:", "Нужны ваши файлы:", "Потрібні ваші файли:", "Precisa de ficheiros teus:"],
    "They go in": ["Mets-les dans", "Leg sie hier ab:", "Mettili in", "Ponlos en", "Włóż je do", "放到：", "入れる場所:", "넣을 곳:", "Zet ze in", "Положите их в", "Покладіть їх у", "Põe-nos em"],
    ", once it is installed.": [", une fois installé.", ", sobald es installiert ist.", ", dopo l'installazione.", ", cuando esté instalado.", ", gdy będzie zainstalowany.", "（安装之后）。", "（インストールしたあと）。", " (설치한 다음).", ", zodra het geïnstalleerd is.", ", когда он будет установлен.", ", коли його буде встановлено.", ", depois de instalado."],
    "Open the folder in Files": ["Ouvrir le dossier dans Fichiers", "Ordner in Dateien öffnen", "Apri la cartella in File", "Abrir la carpeta en Archivos", "Otwórz folder w Plikach", "在“文件”中打开文件夹", "「ファイル」でフォルダを開く", "파일에서 폴더 열기", "Map openen in Bestanden", "Открыть папку в «Файлах»", "Відкрити теку у «Файлах»", "Abrir a pasta em Ficheiros"],
    "Runs only on Ableton Move": ["Marche seulement sur l'Ableton Move", "Läuft nur auf dem Ableton Move", "Gira solo su Ableton Move", "Solo funciona en Ableton Move", "Działa tylko na Ableton Move", "只能在 Ableton Move 上运行", "Ableton Moveでしか動きません", "Ableton Move에서만 돌아갑니다", "Draait alleen op de Ableton Move", "Работает только на Ableton Move", "Працює лише на Ableton Move", "Só corre no Ableton Move"],
    "Runs only on Ableton Move: ~": ["Marche seulement sur l'Ableton Move : ~", "Läuft nur auf dem Ableton Move: ~", "Gira solo su Ableton Move: ~", "Solo funciona en Ableton Move: ~", "Działa tylko na Ableton Move: ~", "只能在 Ableton Move 上运行：~", "Ableton Moveでしか動きません: ~", "Ableton Move에서만 돌아갑니다: ~", "Draait alleen op de Ableton Move: ~", "Работает только на Ableton Move: ~", "Працює лише на Ableton Move: ~", "Só corre no Ableton Move: ~"],
    "It takes over the Move's pads, steps and screen": ["Il prend la main sur les pads, les pas et l'écran du Move", "Es übernimmt die Pads, Steps und den Bildschirm des Move", "Prende il controllo dei pad, degli step e dello schermo del Move", "Toma el control de los pads, los pasos y la pantalla del Move", "Przejmuje pady, kroki i ekran Move", "它会接管 Move 的打击垫、步进键和屏幕", "Moveのパッド、ステップ、画面を専有します", "Move의 패드, 스텝, 화면을 차지합니다", "Hij neemt de pads, stappen en het scherm van de Move over", "Он занимает пэды, шаги и экран Move", "Він займає педи, кроки й екран Move", "Toma conta dos pads, dos passos e do ecrã do Move"],
    "* needs it: remove * first.": ["* en a besoin : supprime d'abord *.", "* braucht es: Entferne zuerst *.", "* ne ha bisogno: rimuovi prima *.", "* lo necesita: quita antes *.", "* tego potrzebuje: usuń najpierw *.", "* 需要它：请先删除 *。", "*が必要としています。先に*を削除してください。", "*에 필요합니다. 먼저 삭제하세요: *.", "* heeft dit nodig: verwijder eerst *.", "Это нужно для *: сначала удалите *.", "Це потрібно для *: спершу видаліть *.", "* precisa dele: remove primeiro *."],
    "* need it: remove them first.": ["* en ont besoin : supprime-les d'abord.", "* brauchen es: Entferne sie zuerst.", "* ne hanno bisogno: rimuovili prima.", "* lo necesitan: quítalos antes.", "* tego potrzebują: usuń je najpierw.", "* 需要它：请先删除它们。", "*が必要としています。先にそれらを削除してください。", "*에 필요합니다. 먼저 그것들을 삭제하세요.", "* hebben dit nodig: verwijder die eerst.", "Это нужно для *: сначала удалите их.", "Це потрібно для *: спершу видаліть їх.", "* precisam dele: remove-os primeiro."],
    "Installs * first.": ["Installe d'abord *.", "Installiert zuerst *.", "Installa prima *.", "Instala antes *.", "Najpierw instaluje *.", "会先安装 *。", "先に*をインストールします。", "먼저 설치됨: *.", "Installeert eerst *.", "Сначала установит *.", "Спершу встановить *.", "Instala primeiro *."],
    "Needed by *": ["Nécessaire à *", "Wird gebraucht von *", "Serve a *", "Lo necesita *", "Potrzebne dla *", "* 需要它", "*が必要としています", "*에 필요함", "Nodig voor *", "Нужно для *", "Потрібно для *", "Necessário para *"],
    "Kind": ["Type", "Art", "Tipo", "Tipo", "Rodzaj", "类型", "種類", "종류", "Soort", "Тип", "Тип", "Tipo"],
    "Version": ["Version", "Version", "Versione", "Versión", "Wersja", "版本", "バージョン", "버전", "Versie", "Версия", "Версія", "Versão"],
    "@dd * installed": ["* installée", "* installiert", "* installata", "* instalada", "* zainstalowana", "* 已安装", "* インストール済み", "* 설치됨", "* geïnstalleerd", "* установлена", "* встановлено", "* instalada"],
    "@dd * out": ["* disponible", "* verfügbar", "* disponibile", "* disponible", "* dostępna", "* 可用", "*が出ています", "* 나옴", "* beschikbaar", "доступна *", "доступна *", "* disponível"],
    "@dd * installed, * out": ["* installée, * disponible", "* installiert, * verfügbar", "* installata, * disponibile", "* instalada, * disponible", "* zainstalowana, * dostępna", "* 已安装，* 可用", "* インストール済み、*が出ています", "* 설치됨, * 나옴", "* geïnstalleerd, * beschikbaar", "* установлена, доступна *", "* встановлено, доступна *", "* instalada, * disponível"],
    "Download": ["Téléchargement", "Download", "Download", "Descarga", "Pobieranie", "下载", "ダウンロード", "다운로드", "Download", "Размер", "Розмір", "Transferência"],
    "# MB": ["# Mo", "# MB", "# MB", "# MB", "# MB", "# MB", "# MB", "# MB", "# MB", "# МБ", "# МБ", "# MB"],
    "Released": ["Sortie", "Erschienen", "Uscita", "Publicado", "Wydano", "发布日期", "公開日", "출시", "Uitgebracht", "Выпущено", "Випущено", "Lançamento"],
    "Needs Schwung": ["Demande Schwung", "Braucht Schwung", "Richiede Schwung", "Necesita Schwung", "Wymaga Schwung", "需要 Schwung", "必要なSchwung", "필요한 Schwung", "Vereist Schwung", "Нужен Schwung", "Потрібен Schwung", "Precisa de Schwung"],
    "@dd * or newer": ["* ou plus récent", "* oder neuer", "* o più recente", "* o más reciente", "* lub nowszy", "* 或更新版本", "* 以降", "* 이상", "* of nieuwer", "* или новее", "* або новіший", "* ou mais recente"],
    "Installs first": ["Installe d'abord", "Installiert zuerst", "Installa prima", "Instala antes", "Najpierw instaluje", "会先安装", "先にインストール", "먼저 설치", "Installeert eerst", "Сначала установит", "Спершу встановить", "Instala primeiro"],
    "Comes with": ["Fourni avec", "Enthält auch", "Include", "Incluye", "Zawiera też", "附带", "付属", "함께 설치", "Komt met", "В комплекте", "У комплекті", "Inclui"],
    "Python # of its own: # MB more to download, about # MB on the card": ["Son propre Python # : # Mo de plus à télécharger, environ # Mo sur la carte", "Ein eigenes Python #: # MB mehr zum Herunterladen, etwa # MB auf der Karte", "Un Python # proprio: # MB in più da scaricare, circa # MB sulla scheda", "Su propio Python #: # MB más para descargar, unos # MB en la tarjeta", "Własny Python #: # MB więcej do pobrania, około # MB na karcie", "自带的 Python #：多下载 # MB，在卡上约占 # MB", "専用のPython #: ダウンロードが# MB増え、カードで約# MB使います", "전용 Python #: # MB 더 다운로드, 카드에서 약 # MB 사용", "Een eigen Python #: # MB extra te downloaden, ongeveer # MB op de kaart", "Свой Python #: ещё # МБ для скачивания, около # МБ на карте", "Власний Python #: ще # МБ для завантаження, близько # МБ на карті", "Um Python # próprio: mais # MB para transferir, cerca de # MB no cartão"],
    "Tags": ["Mots-clés", "Schlagwörter", "Etichette", "Etiquetas", "Tagi", "标签", "タグ", "태그", "Labels", "Метки", "Мітки", "Etiquetas"],
    "Author": ["Auteur", "Autor", "Autore", "Autor", "Autor", "作者", "作者", "만든 사람", "Maker", "Автор", "Автор", "Autor"],
    "Source and notes on GitHub": ["Code source et notes sur GitHub", "Quellcode und Notizen auf GitHub", "Codice sorgente e note su GitHub", "Código fuente y notas en GitHub", "Kod źródłowy i notatki na GitHubie", "GitHub 上的源代码和说明", "GitHubのソースコードと説明", "GitHub의 소스 코드와 설명", "Broncode en notities op GitHub", "Исходный код и заметки на GitHub", "Вихідний код і нотатки на GitHub", "Código-fonte e notas no GitHub"],
    "Settings": ["Réglages", "Einstellungen", "Impostazioni", "Ajustes", "Ustawienia", "设置", "設定", "설정", "Instellingen", "Настройки", "Налаштування", "Definições"],
    "Used from the next time * is loaded.": ["Pris en compte au prochain chargement de *.", "Gilt, sobald * das nächste Mal geladen wird.", "In uso dalla prossima volta che * viene caricato.", "Se usa la próxima vez que se cargue *.", "Zadziała przy następnym wczytaniu *.", "下次加载 * 时生效。", "次に*を読み込んだときから使われます。", "다음에 불러올 때부터 사용됩니다: *.", "Gaat in zodra * opnieuw wordt geladen.", "Начнёт действовать при следующей загрузке *.", "Почне діяти під час наступного завантаження *.", "Usado a partir da próxima vez que * for carregado."],
    "Saved: type a new one to change it": ["Enregistré : tapes-en un autre pour le changer", "Gesichert: Tipp zum Ändern etwas Neues ein", "Salvato: scrivine uno nuovo per cambiarlo", "Guardado: escribe otro para cambiarlo", "Zapisano: wpisz nowy, żeby zmienić", "已保存：输入新的即可更改", "保存済み: 変えるには新しく入力", "저장됨: 바꾸려면 새로 입력하세요", "Opgeslagen: typ een nieuwe om te wijzigen", "Сохранено: введите новое, чтобы изменить", "Збережено: введіть нове, щоб змінити", "Guardado: escreve outro para o mudar"],
    "Not set": ["Pas encore rempli", "Nicht gesetzt", "Non impostato", "Sin definir", "Nie ustawiono", "未设置", "未設定", "설정 안 됨", "Niet ingesteld", "Не задано", "Не задано", "Não definido"],
    "Save": ["Enregistrer", "Sichern", "Salva", "Guardar", "Zapisz", "保存", "保存", "저장", "Opslaan", "Сохранить", "Зберегти", "Guardar"],
    "Clear": ["Effacer", "Löschen", "Cancella", "Borrar", "Wyczyść", "清除", "消去", "지우기", "Wissen", "Стереть", "Стерти", "Apagar"],
    "On the MPC:": ["Sur le sampleur :", "Auf dem MPC:", "Sull'MPC:", "En el MPC:", "Na MPC:", "在 MPC 上：", "MPCでは:", "MPC에서는:", "Op de MPC:", "На MPC:", "На MPC:", "Na MPC:"],
    "Crate Dig needs one: without it, Discogs refuses its searches.": ["Crate Dig en a besoin : sans lui, Discogs refuse ses recherches.", "Crate Dig braucht eins: Ohne lehnt Discogs seine Suchen ab.", "Crate Dig ne ha bisogno: senza, Discogs rifiuta le sue ricerche.", "Crate Dig necesita uno: sin él, Discogs rechaza sus búsquedas.", "Crate Dig go potrzebuje: bez niego Discogs odrzuca wyszukiwania.", "Crate Dig 需要它：没有它，Discogs 会拒绝搜索。", "Crate Digにはこれが必要です。ないと、Discogsが検索を受け付けません。", "Crate Dig에 필요합니다. 없으면 Discogs가 검색을 거부합니다.", "Crate Dig heeft er een nodig: zonder weigert Discogs zijn zoekopdrachten.", "Он нужен для Crate Dig: без него Discogs отклоняет поиск.", "Він потрібен для Crate Dig: без нього Discogs відхиляє пошук.", "O Crate Dig precisa de um: sem ele, o Discogs recusa as pesquisas."],
    "Get one": ["En obtenir un", "Eins holen", "Ottienine uno", "Conseguir uno", "Zdobądź", "获取", "入手する", "받기", "Er een aanvragen", "Получить", "Отримати", "Obter um"],

    // ---- A module's file, sent from the computer
    "Install from a file": ["Installer depuis un fichier", "Aus einer Datei installieren", "Installa da un file", "Instalar desde un archivo", "Zainstaluj z pliku", "从文件安装", "ファイルからインストール", "파일에서 설치", "Installeren vanuit een bestand", "Установить из файла", "Встановити з файлу", "Instalar a partir de um ficheiro"],
    ".tar.gz or .tgz": [".tar.gz ou .tgz", ".tar.gz oder .tgz", ".tar.gz o .tgz", ".tar.gz o .tgz", ".tar.gz lub .tgz", ".tar.gz 或 .tgz", ".tar.gzか.tgz", ".tar.gz 또는 .tgz", ".tar.gz of .tgz", ".tar.gz или .tgz", ".tar.gz або .tgz", ".tar.gz ou .tgz"],
    "A module's archive you downloaded": ["L'archive d'un module que tu as téléchargée", "Das Archiv eines Moduls, das du heruntergeladen hast", "L'archivio di un modulo che hai scaricato", "El archivo comprimido de un módulo que has descargado", "Pobrane archiwum modułu", "你下载的模块压缩包", "ダウンロードしたモジュールのアーカイブ", "내려받은 모듈 압축 파일", "Het archief van een module dat je hebt gedownload", "Скачанный архив модуля", "Завантажений архів модуля", "O arquivo de um módulo que transferiste"],
    "Drop it here or choose it. It installs like one from the catalog.": ["Dépose-la ici ou choisis-la. Le module s'installe comme ceux du catalogue.", "Leg es hier ab oder wähl es aus. Es wird wie eins aus dem Katalog installiert.", "Trascinalo qui o sceglilo. Si installa come quelli del catalogo.", "Suéltalo aquí o elígelo. Se instala como los del catálogo.", "Upuść je tutaj lub wybierz. Zainstaluje się tak jak te z katalogu.", "拖放到此处或选择它。安装方式和目录里的模块一样。", "ここにドロップするか選択します。カタログのモジュールと同じようにインストールされます。", "여기에 놓거나 선택하세요. 카탈로그의 모듈처럼 설치됩니다.", "Sleep het hierheen of kies het. Het wordt geïnstalleerd zoals een uit de catalogus.", "Перетащите его сюда или выберите. Он установится, как модули из каталога.", "Перетягніть його сюди або виберіть. Він встановиться, як модулі з каталогу.", "Larga-o aqui ou escolhe-o. Instala-se como os do catálogo."],
    "Drop to install the module": ["Dépose pour installer le module", "Ablegen, um das Modul zu installieren", "Rilascia per installare il modulo", "Suelta para instalar el módulo", "Upuść, żeby zainstalować moduł", "松开即可安装模块", "ドロップしてモジュールをインストール", "놓으면 모듈이 설치됩니다", "Laat los om de module te installeren", "Отпустите, чтобы установить модуль", "Відпустіть, щоб встановити модуль", "Larga para instalar o módulo"],
    "That is not a module's archive: choose a .tar.gz or .tgz file.": ["Ce n'est pas l'archive d'un module : choisis un fichier .tar.gz ou .tgz.", "Das ist kein Modul-Archiv: Wähl eine .tar.gz- oder .tgz-Datei.", "Non è l'archivio di un modulo: scegli un file .tar.gz o .tgz.", "Eso no es el archivo de un módulo: elige un archivo .tar.gz o .tgz.", "To nie jest archiwum modułu: wybierz plik .tar.gz lub .tgz.", "这不是模块压缩包：请选择 .tar.gz 或 .tgz 文件。", "モジュールのアーカイブではありません。.tar.gzか.tgzのファイルを選んでください。", "모듈 압축 파일이 아닙니다. .tar.gz 또는 .tgz 파일을 고르세요.", "Dat is geen module-archief: kies een .tar.gz- of .tgz-bestand.", "Это не архив модуля: выберите файл .tar.gz или .tgz.", "Це не архів модуля: виберіть файл .tar.gz або .tgz.", "Isso não é o arquivo de um módulo: escolhe um ficheiro .tar.gz ou .tgz."],
    "Choose a module's .tar.gz or .tgz file": ["Choisis le fichier .tar.gz ou .tgz d'un module", "Wähl die .tar.gz- oder .tgz-Datei eines Moduls", "Scegli il file .tar.gz o .tgz di un modulo", "Elige el archivo .tar.gz o .tgz de un módulo", "Wybierz plik .tar.gz lub .tgz modułu", "请选择模块的 .tar.gz 或 .tgz 文件", "モジュールの.tar.gzか.tgzのファイルを選んでください", "모듈의 .tar.gz 또는 .tgz 파일을 고르세요", "Kies het .tar.gz- of .tgz-bestand van een module", "Выберите файл .tar.gz или .tgz модуля", "Виберіть файл .tar.gz або .tgz модуля", "Escolhe o ficheiro .tar.gz ou .tgz de um módulo"],
    "That file is empty.": ["Ce fichier est vide.", "Diese Datei ist leer.", "Quel file è vuoto.", "Ese archivo está vacío.", "Ten plik jest pusty.", "这个文件是空的。", "このファイルは空です。", "빈 파일입니다.", "Dat bestand is leeg.", "Этот файл пуст.", "Цей файл порожній.", "Esse ficheiro está vazio."],
    "The file is empty": ["Le fichier est vide", "Die Datei ist leer", "Il file è vuoto", "El archivo está vacío", "Plik jest pusty", "文件是空的", "ファイルが空です", "파일이 비어 있습니다", "Het bestand is leeg", "Файл пуст", "Файл порожній", "O ficheiro está vazio"],
    "Checking with the MPC…": ["Vérification avec le sampleur…", "MPC wird gefragt…", "Controllo con l'MPC…", "Comprobando con el MPC…", "Sprawdzanie z MPC…", "正在向 MPC 确认…", "MPCに確認中…", "MPC에 확인하는 중…", "Controleren bij de MPC…", "Проверка с MPC…", "Перевірка з MPC…", "A verificar com a MPC…"],
    "The MPC is not answering.": ["Le sampleur ne répond pas.", "Der MPC antwortet nicht.", "L'MPC non risponde.", "El MPC no responde.", "MPC nie odpowiada.", "MPC 没有响应。", "MPCが応答しません。", "MPC가 응답하지 않습니다.", "De MPC reageert niet.", "MPC не отвечает.", "MPC не відповідає.", "A MPC não responde."],
    "The MPC stopped answering.": ["Le sampleur ne répond plus.", "Der MPC antwortet nicht mehr.", "L'MPC non risponde più.", "El MPC ya no responde.", "MPC przestało odpowiadać.", "MPC 已停止响应。", "MPCが応答しなくなりました。", "MPC가 더 이상 응답하지 않습니다.", "De MPC reageert niet meer.", "MPC перестал отвечать.", "MPC перестав відповідати.", "A MPC deixou de responder."],
    "The MPC refused it": ["Le sampleur a refusé", "Der MPC hat es abgelehnt", "L'MPC ha rifiutato", "El MPC lo ha rechazado", "MPC odmówiło", "MPC 拒绝了请求", "MPCが受け付けませんでした", "MPC가 거부했습니다", "De MPC heeft het geweigerd", "MPC отклонил запрос", "MPC відхилив запит", "A MPC recusou"],
    "The SD card is with your computer: take it back on the MPC first.": ["La carte SD est prêtée à ton ordinateur : reprends-la d'abord sur le sampleur.", "Die SD-Karte ist an deinen Computer verliehen: Hol sie zuerst am MPC zurück.", "La scheda SD è prestata al computer: prima riprendila sull'MPC.", "La tarjeta SD está prestada a tu ordenador: recupérala antes en el MPC.", "Karta SD jest udostępniona komputerowi: najpierw odbierz ją na MPC.", "SD 卡正由电脑使用：请先在 MPC 上收回它。", "SDカードはパソコンが使用中です。先にMPCでカードを戻してください。", "SD 카드를 컴퓨터에서 사용 중입니다. 먼저 MPC에서 카드를 되찾으세요.", "De SD-kaart is uitgeleend aan je computer: haal haar eerst terug op de MPC.", "SD-карта передана компьютеру: сначала верните её на MPC.", "SD-карту передано комп’ютеру: спершу поверніть її на MPC.", "O cartão SD está emprestado ao computador: recupera-o primeiro na MPC."],
    "Put an SD card in the MPC first.": ["Mets d'abord une carte SD dans le sampleur.", "Steck zuerst eine SD-Karte in den MPC.", "Prima inserisci una scheda SD nell'MPC.", "Pon antes una tarjeta SD en el MPC.", "Najpierw włóż kartę SD do MPC.", "请先在 MPC 中插入 SD 卡。", "先にMPCにSDカードを入れてください。", "먼저 MPC에 SD 카드를 넣으세요.", "Steek eerst een SD-kaart in de MPC.", "Сначала вставьте SD-карту в MPC.", "Спершу вставте SD-карту в MPC.", "Põe primeiro um cartão SD na MPC."],
    "Too big for a module: it is # MB, and a module is # MB at the most": ["Trop gros pour un module : il fait # Mo, et un module fait # Mo au plus", "Zu groß für ein Modul: Es hat # MB, und ein Modul hat höchstens # MB", "Troppo grande per un modulo: è di # MB, e un modulo è al massimo di # MB", "Demasiado grande para un módulo: ocupa # MB, y un módulo ocupa # MB como máximo", "Za duży jak na moduł: ma # MB, a moduł może mieć najwyżej # MB", "对模块来说太大：它有 # MB，而模块最大 # MB", "モジュールには大きすぎます。# MBありますが、モジュールは最大# MBです", "모듈로는 너무 큽니다. # MB인데, 모듈은 최대 # MB입니다", "Te groot voor een module: het is # MB, en een module is hoogstens # MB", "Слишком большой для модуля: в нём # МБ, а в модуле не больше # МБ", "Завеликий для модуля: у ньому # МБ, а в модулі не більше # МБ", "Grande demais para um módulo: tem # MB, e um módulo tem no máximo # MB"],
    "Sending *…": ["Envoi : *…", "Senden: *…", "Invio: *…", "Enviando: *…", "Wysyłanie: *…", "正在发送：*…", "送信中: *…", "보내는 중: *…", "Verzenden: *…", "Отправка: *…", "Надсилання: *…", "A enviar: *…"],
    "Sent. Installing * on the MPC.": ["Envoyé. Installation sur le sampleur : *.", "Gesendet. Wird auf dem MPC installiert: *.", "Inviato. Installazione sull'MPC: *.", "Enviado. Instalando en el MPC: *.", "Wysłano. Instalowanie na MPC: *.", "已发送。正在 MPC 上安装：*。", "送信しました。MPCにインストール中: *。", "보냈습니다. MPC에 설치하는 중: *.", "Verzonden. Installeren op de MPC: *.", "Отправлено. Установка на MPC: *.", "Надіслано. Встановлення на MPC: *.", "Enviado. A instalar na MPC: *."],
    "The upload broke off: the MPC may have refused it (its card taken out or lent, or busy) or stopped answering.": ["L'envoi s'est coupé : le sampleur l'a peut-être refusé (carte retirée ou prêtée, ou sampleur occupé), ou il ne répond plus.", "Das Senden brach ab: Vielleicht hat der MPC es abgelehnt (Karte entnommen oder verliehen, oder beschäftigt), oder er antwortet nicht mehr.", "L'invio si è interrotto: forse l'MPC l'ha rifiutato (scheda tolta o prestata, o occupato), oppure non risponde più.", "El envío se cortó: quizá el MPC lo ha rechazado (tarjeta quitada o prestada, u ocupado) o ya no responde.", "Wysyłanie zostało przerwane: MPC mogło odmówić (karta wyjęta lub udostępniona, albo MPC jest zajęte) lub przestało odpowiadać.", "发送中断：可能是 MPC 拒绝了（卡被取出或借出，或者正忙），或者 MPC 已停止响应。", "送信が途切れました。MPCが受け付けなかったか（カードが抜かれた、使用中、または処理中）、応答しなくなった可能性があります。", "전송이 끊겼습니다. MPC가 거부했거나(카드가 빠졌거나 컴퓨터에서 사용 중이거나 바쁨) 응답을 멈췄을 수 있습니다.", "Het verzenden brak af: misschien heeft de MPC het geweigerd (kaart eruit of uitgeleend, of bezig), of hij reageert niet meer.", "Отправка прервалась: возможно, MPC отклонил файл (карта вынута или передана компьютеру, либо MPC занят) или перестал отвечать.", "Надсилання перервалося: можливо, MPC відхилив файл (карту вийнято чи передано комп’ютеру, або MPC зайнятий) чи перестав відповідати.", "O envio foi interrompido: a MPC pode tê-lo recusado (cartão retirado ou emprestado, ou ocupada) ou ter deixado de responder."],
    "The upload stopped before the end": ["L'envoi s'est arrêté avant la fin", "Das Senden brach vor dem Ende ab", "L'invio si è fermato prima della fine", "El envío se detuvo antes de terminar", "Wysyłanie zatrzymało się przed końcem", "发送未完成就停止了", "送信が途中で止まりました", "전송이 끝나기 전에 멈췄습니다", "Het verzenden stopte voor het einde", "Отправка остановилась до конца", "Надсилання зупинилося до кінця", "O envio parou antes do fim"],

    // ---- The MPC's reasons (manager.cpp, store.cpp, plugin_installer.cpp, schwung_routes.cpp, https.cpp)
    "The SD card is with the computer: take it back on the MPC first": ["La carte SD est prêtée à l'ordinateur : reprends-la d'abord sur le sampleur", "Die SD-Karte ist an den Computer verliehen: Hol sie zuerst am MPC zurück", "La scheda SD è prestata al computer: prima riprendila sull'MPC", "La tarjeta SD está prestada al ordenador: recupérala antes en el MPC", "Karta SD jest udostępniona komputerowi: najpierw odbierz ją na MPC", "SD 卡正由电脑使用：请先在 MPC 上收回它", "SDカードはパソコンが使用中です。先にMPCでカードを戻してください", "SD 카드를 컴퓨터에서 사용 중입니다. 먼저 MPC에서 카드를 되찾으세요", "De SD-kaart is uitgeleend aan de computer: haal haar eerst terug op de MPC", "SD-карта передана компьютеру: сначала верните её на MPC", "SD-карту передано комп’ютеру: спершу поверніть її на MPC", "O cartão SD está emprestado ao computador: recupera-o primeiro na MPC"],
    "No SD card in the MPC: plug-ins are kept on the card, put one in first": ["Pas de carte SD dans le sampleur : les plug-ins sont gardés sur la carte, mets-en d'abord une", "Keine SD-Karte im MPC: Plug-ins liegen auf der Karte, steck zuerst eine ein", "Nessuna scheda SD nell'MPC: i plug-in si tengono sulla scheda, prima inseriscine una", "No hay tarjeta SD en el MPC: los plug-ins se guardan en la tarjeta, pon antes una", "Brak karty SD w MPC: wtyczki są trzymane na karcie, najpierw ją włóż", "MPC 中没有 SD 卡：插件保存在卡上，请先插入一张卡", "MPCにSDカードがありません。プラグインはカードに保存されます。先にカードを入れてください", "MPC에 SD 카드가 없습니다. 플러그인은 카드에 보관됩니다. 먼저 카드를 넣으세요", "Geen SD-kaart in de MPC: plug-ins staan op de kaart, steek er eerst een in", "В MPC нет SD-карты: плагины хранятся на карте, сначала вставьте её", "У MPC немає SD-карти: плагіни зберігаються на карті, спершу вставте її", "Não há cartão SD na MPC: os plug-ins ficam no cartão, põe primeiro um"],
    "No SD card in the MPC: modules are kept on the card, put one in first": ["Pas de carte SD dans le sampleur : les modules sont gardés sur la carte, mets-en d'abord une", "Keine SD-Karte im MPC: Module liegen auf der Karte, steck zuerst eine ein", "Nessuna scheda SD nell'MPC: i moduli si tengono sulla scheda, prima inseriscine una", "No hay tarjeta SD en el MPC: los módulos se guardan en la tarjeta, pon antes una", "Brak karty SD w MPC: moduły są trzymane na karcie, najpierw ją włóż", "MPC 中没有 SD 卡：模块保存在卡上，请先插入一张卡", "MPCにSDカードがありません。モジュールはカードに保存されます。先にカードを入れてください", "MPC에 SD 카드가 없습니다. 모듈은 카드에 보관됩니다. 먼저 카드를 넣으세요", "Geen SD-kaart in de MPC: modules staan op de kaart, steek er eerst een in", "В MPC нет SD-карты: модули хранятся на карте, сначала вставьте её", "У MPC немає SD-карти: модулі зберігаються на карті, спершу вставте її", "Não há cartão SD na MPC: os módulos ficam no cartão, põe primeiro um"],
    "No card: put one in (plug-ins are kept on it)": ["Pas de carte : mets-en une (les plug-ins sont gardés dessus)", "Keine Karte: Steck eine ein (Plug-ins liegen darauf)", "Nessuna scheda: inseriscine una (i plug-in si tengono lì)", "No hay tarjeta: pon una (los plug-ins se guardan en ella)", "Brak karty: włóż ją (na niej są trzymane wtyczki)", "没有卡：请插入一张（插件保存在卡上）", "カードがありません。入れてください（プラグインはカードに保存されます）", "카드가 없습니다. 카드를 넣으세요 (플러그인은 카드에 보관됩니다)", "Geen kaart: steek er een in (daar staan de plug-ins op)", "Нет карты: вставьте её (плагины хранятся на ней)", "Немає карти: вставте її (плагіни зберігаються на ній)", "Sem cartão: põe um (os plug-ins ficam nele)"],
    "No card: put one in (modules are kept on it)": ["Pas de carte : mets-en une (les modules sont gardés dessus)", "Keine Karte: Steck eine ein (Module liegen darauf)", "Nessuna scheda: inseriscine una (i moduli si tengono lì)", "No hay tarjeta: pon una (los módulos se guardan en ella)", "Brak karty: włóż ją (na niej są trzymane moduły)", "没有卡：请插入一张（模块保存在卡上）", "カードがありません。入れてください（モジュールはカードに保存されます）", "카드가 없습니다. 카드를 넣으세요 (모듈은 카드에 보관됩니다)", "Geen kaart: steek er een in (daar staan de modules op)", "Нет карты: вставьте её (модули хранятся на ней)", "Немає карти: вставте її (модулі зберігаються на ній)", "Sem cartão: põe um (os módulos ficam nele)"],
    "The MPC is busy with other plug-ins: try again once the queue is done": ["Le sampleur est occupé avec d'autres plug-ins : réessaie quand la file d'attente est finie", "Der MPC ist mit anderen Plug-ins beschäftigt: Versuch es noch einmal, wenn die Warteschlange fertig ist", "L'MPC è occupato con altri plug-in: riprova quando la coda è finita", "El MPC está ocupado con otros plug-ins: vuelve a intentarlo cuando termine la cola", "MPC zajmuje się innymi wtyczkami: spróbuj ponownie, gdy kolejka się skończy", "MPC 正在处理其他插件：队列完成后请重试", "MPCはほかのプラグインを処理中です。順番待ちが終わったら、もう一度試してください", "MPC가 다른 플러그인을 처리하고 있습니다. 대기열이 끝나면 다시 시도하세요", "De MPC is bezig met andere plug-ins: probeer het opnieuw als de wachtrij klaar is", "MPC занят другими плагинами: попробуйте снова, когда очередь закончится", "MPC зайнятий іншими плагінами: спробуйте знову, коли черга закінчиться", "A MPC está ocupada com outros plug-ins: tenta outra vez quando a fila acabar"],
    "The MPC is busy with other modules: try again once the queue is done": ["Le sampleur est occupé avec d'autres modules : réessaie quand la file d'attente est finie", "Der MPC ist mit anderen Modulen beschäftigt: Versuch es noch einmal, wenn die Warteschlange fertig ist", "L'MPC è occupato con altri moduli: riprova quando la coda è finita", "El MPC está ocupado con otros módulos: vuelve a intentarlo cuando termine la cola", "MPC zajmuje się innymi modułami: spróbuj ponownie, gdy kolejka się skończy", "MPC 正在处理其他模块：队列完成后请重试", "MPCはほかのモジュールを処理中です。順番待ちが終わったら、もう一度試してください", "MPC가 다른 모듈을 처리하고 있습니다. 대기열이 끝나면 다시 시도하세요", "De MPC is bezig met andere modules: probeer het opnieuw als de wachtrij klaar is", "MPC занят другими модулями: попробуйте снова, когда очередь закончится", "MPC зайнятий іншими модулями: спробуйте знову, коли черга закінчиться", "A MPC está ocupada com outros módulos: tenta outra vez quando a fila acabar"],
    "The queue is full: try again once a job is done": ["La file d'attente est pleine : réessaie quand une tâche est finie", "Die Warteschlange ist voll: Versuch es noch einmal, wenn etwas fertig ist", "La coda è piena: riprova quando qualcosa è finito", "La cola está llena: vuelve a intentarlo cuando termine una tarea", "Kolejka jest pełna: spróbuj ponownie, gdy coś się skończy", "队列已满：完成一项后请重试", "順番待ちがいっぱいです。1つ終わったら、もう一度試してください", "대기열이 가득 찼습니다. 작업이 하나 끝나면 다시 시도하세요", "De wachtrij is vol: probeer het opnieuw als er iets klaar is", "Очередь заполнена: попробуйте снова, когда что-нибудь закончится", "Черга заповнена: спробуйте знову, коли щось закінчиться", "A fila está cheia: tenta outra vez quando uma tarefa acabar"],
    "The card is still being read: try again in a moment": ["La carte est encore en cours de lecture : réessaie dans un instant", "Die Karte wird noch gelesen: Versuch es gleich noch einmal", "La scheda è ancora in lettura: riprova tra un momento", "La tarjeta todavía se está leyendo: vuelve a intentarlo en un momento", "Karta jest jeszcze czytana: spróbuj ponownie za chwilę", "卡仍在读取中：请稍后重试", "カードをまだ読み込んでいます。少し待ってから、もう一度試してください", "카드를 아직 읽고 있습니다. 잠시 후 다시 시도하세요", "De kaart wordt nog gelezen: probeer het zo opnieuw", "Карта ещё читается: попробуйте снова через минуту", "Карта ще читається: спробуйте знову за хвилину", "O cartão ainda está a ser lido: tenta outra vez daqui a pouco"],
    "The card was lent": ["La carte a été prêtée à l'ordinateur", "Die Karte wurde an den Computer verliehen", "La scheda è stata prestata al computer", "La tarjeta se prestó al ordenador", "Karta została udostępniona komputerowi", "卡已借给电脑", "カードがパソコンに貸し出されました", "카드가 컴퓨터로 넘어갔습니다", "De kaart is uitgeleend aan de computer", "Карта была передана компьютеру", "Карту було передано комп’ютеру", "O cartão foi emprestado ao computador"],
    "The card was taken out": ["La carte a été retirée", "Die Karte wurde herausgenommen", "La scheda è stata tolta", "Se quitó la tarjeta", "Karta została wyjęta", "卡被取出了", "カードが抜かれました", "카드가 빠졌습니다", "De kaart is eruit gehaald", "Карту вынули", "Карту вийняли", "O cartão foi retirado"],
    "The card was lent as the file came": ["La carte a été prêtée pendant l'envoi du fichier", "Die Karte wurde während des Sendens verliehen", "La scheda è stata prestata durante l'invio del file", "La tarjeta se prestó mientras llegaba el archivo", "Karta została udostępniona komputerowi podczas wysyłania pliku", "发送文件时卡被借出了", "ファイルの送信中にカードが貸し出されました", "파일을 보내는 동안 카드가 컴퓨터로 넘어갔습니다", "De kaart is uitgeleend terwijl het bestand binnenkwam", "Карту передали компьютеру во время отправки файла", "Карту передали комп’ютеру під час надсилання файлу", "O cartão foi emprestado durante o envio do ficheiro"],
    "The card was taken out as the file came": ["La carte a été retirée pendant l'envoi du fichier", "Die Karte wurde während des Sendens herausgenommen", "La scheda è stata tolta durante l'invio del file", "Se quitó la tarjeta mientras llegaba el archivo", "Karta została wyjęta podczas wysyłania pliku", "发送文件时卡被取出了", "ファイルの送信中にカードが抜かれました", "파일을 보내는 동안 카드가 빠졌습니다", "De kaart is eruit gehaald terwijl het bestand binnenkwam", "Карту вынули во время отправки файла", "Карту вийняли під час надсилання файлу", "O cartão foi retirado durante o envio do ficheiro"],
    "A card was put in": ["Une carte a été mise", "Eine Karte wurde eingesteckt", "È stata inserita una scheda", "Se puso una tarjeta", "Włożono kartę", "插入了一张卡", "カードが入れられました", "카드를 넣었습니다", "Er is een kaart ingestoken", "Вставили карту", "Вставили карту", "Foi posto um cartão"],
    "Another card was put in": ["Une autre carte a été mise", "Eine andere Karte wurde eingesteckt", "È stata inserita un'altra scheda", "Se puso otra tarjeta", "Włożono inną kartę", "插入了另一张卡", "別のカードが入れられました", "다른 카드를 넣었습니다", "Er is een andere kaart ingestoken", "Вставили другую карту", "Вставили іншу карту", "Foi posto outro cartão"],
    "The card changed. Look again": ["La carte a changé. Regarde de nouveau", "Die Karte hat sich geändert. Schau noch einmal nach", "La scheda è cambiata. Guarda di nuovo", "La tarjeta ha cambiado. Mira otra vez", "Karta się zmieniła. Sprawdź jeszcze raz", "卡的内容变了。请再看一次", "カードの内容が変わりました。もう一度確かめてください", "카드 내용이 바뀌었습니다. 다시 확인하세요", "De kaart is veranderd. Kijk nog eens", "Карта изменилась. Посмотрите ещё раз", "Карта змінилася. Подивіться ще раз", "O cartão mudou. Vê outra vez"],
    "The card cannot be written": ["Impossible d'écrire sur la carte", "Auf die Karte lässt sich nicht schreiben", "Impossibile scrivere sulla scheda", "No se puede escribir en la tarjeta", "Nie można zapisać na karcie", "无法写入卡", "カードに書き込めません", "카드에 쓸 수 없습니다", "Er kan niet op de kaart worden geschreven", "Не удаётся записать на карту", "Не вдається записати на карту", "Não é possível escrever no cartão"],
    "The card cannot be written: ~": ["Impossible d'écrire sur la carte : ~", "Auf die Karte lässt sich nicht schreiben: ~", "Impossibile scrivere sulla scheda: ~", "No se puede escribir en la tarjeta: ~", "Nie można zapisać na karcie: ~", "无法写入卡：~", "カードに書き込めません: ~", "카드에 쓸 수 없습니다: ~", "Er kan niet op de kaart worden geschreven: ~", "Не удаётся записать на карту: ~", "Не вдається записати на карту: ~", "Não é possível escrever no cartão: ~"],
    "Not enough room on the card: # MB needed, # MB free": ["Pas assez de place sur la carte : il faut # Mo, il reste # Mo", "Nicht genug Platz auf der Karte: # MB nötig, # MB frei", "Spazio insufficiente sulla scheda: servono # MB, liberi # MB", "No hay sitio en la tarjeta: hacen falta # MB, quedan # MB libres", "Za mało miejsca na karcie: potrzeba # MB, wolne # MB", "卡上空间不足：需要 # MB，剩余 # MB", "カードの空きが足りません。必要: # MB、空き: # MB", "카드 공간이 부족합니다. 필요: # MB, 남음: # MB", "Niet genoeg ruimte op de kaart: # MB nodig, # MB vrij", "На карте мало места: нужно # МБ, свободно # МБ", "На карті мало місця: потрібно # МБ, вільно # МБ", "Não há espaço no cartão: são precisos # MB, livres # MB"],
    "Not enough room on the card: what came leaves less than the # MB installing needs free": ["Pas assez de place sur la carte : l'installation a besoin de # Mo libres", "Nicht genug Platz auf der Karte: Die Installation braucht # MB frei", "Spazio insufficiente sulla scheda: l'installazione ha bisogno di # MB liberi", "No hay sitio en la tarjeta: la instalación necesita # MB libres", "Za mało miejsca na karcie: instalacja potrzebuje # MB wolnego miejsca", "卡上空间不足：安装需要 # MB 剩余空间", "カードの空きが足りません。インストールには# MBの空きが必要です", "카드 공간이 부족합니다. 설치하려면 # MB가 비어 있어야 합니다", "Niet genoeg ruimte op de kaart: installeren heeft # MB vrij nodig", "На карте мало места: для установки нужно # МБ свободными", "На карті мало місця: для встановлення потрібно # МБ вільними", "Não há espaço no cartão: a instalação precisa de # MB livres"],
    "The card is too full: * needs # MB free": ["La carte est trop pleine : * a besoin de # Mo libres", "Die Karte ist zu voll: * braucht # MB frei", "La scheda è troppo piena: * ha bisogno di # MB liberi", "La tarjeta está demasiado llena: * necesita # MB libres", "Karta jest zbyt pełna: * potrzebuje # MB wolnego miejsca", "卡太满了：* 需要 # MB 剩余空间", "カードがいっぱいです。*には# MBの空きが必要です", "카드가 거의 찼습니다. *: # MB가 비어 있어야 합니다", "De kaart is te vol: * heeft # MB vrij nodig", "Карта слишком заполнена: для * нужно # МБ свободными", "Карта надто заповнена: для * потрібно # МБ вільними", "O cartão está demasiado cheio: * precisa de # MB livres"],
    "The card is too full: removing * needs # MB free to keep your files": ["La carte est trop pleine : pour supprimer * et garder tes fichiers, il faut # Mo libres", "Die Karte ist zu voll: Um * zu entfernen und deine Dateien zu behalten, müssen # MB frei sein", "La scheda è troppo piena: per rimuovere * e tenere i tuoi file servono # MB liberi", "La tarjeta está demasiado llena: para quitar * y conservar tus archivos hacen falta # MB libres", "Karta jest zbyt pełna: żeby usunąć * i zachować twoje pliki, potrzeba # MB wolnego miejsca", "卡太满了：删除 * 并保留你的文件需要 # MB 剩余空间", "カードがいっぱいです。*を削除して自分のファイルを残すには、# MBの空きが必要です", "카드가 거의 찼습니다. * 삭제 시 내 파일을 남기려면 # MB가 비어 있어야 합니다", "De kaart is te vol: om * te verwijderen en je bestanden te houden is # MB vrij nodig", "Карта слишком заполнена: чтобы удалить * и сохранить ваши файлы, нужно # МБ свободными", "Карта надто заповнена: щоб видалити * і зберегти ваші файли, потрібно # МБ вільними", "O cartão está demasiado cheio: para remover * e guardar os teus ficheiros são precisos # MB livres"],
    "The list could not be fetched: ~": ["Impossible de télécharger la liste : ~", "Die Liste konnte nicht geladen werden: ~", "Impossibile scaricare la lista: ~", "No se pudo descargar la lista: ~", "Nie udało się pobrać listy: ~", "无法获取列表：~", "リストを取得できませんでした: ~", "목록을 가져오지 못했습니다: ~", "De lijst kon niet worden opgehaald: ~", "Не удалось получить список: ~", "Не вдалося отримати список: ~", "Não foi possível obter a lista: ~"],
    "The catalog could not be fetched: ~": ["Impossible de télécharger le catalogue : ~", "Der Katalog konnte nicht geladen werden: ~", "Impossibile scaricare il catalogo: ~", "No se pudo descargar el catálogo: ~", "Nie udało się pobrać katalogu: ~", "无法获取目录：~", "カタログを取得できませんでした: ~", "카탈로그를 가져오지 못했습니다: ~", "De catalogus kon niet worden opgehaald: ~", "Не удалось получить каталог: ~", "Не вдалося отримати каталог: ~", "Não foi possível obter o catálogo: ~"],
    "The list could not be checked": ["La liste n'a pas pu être vérifiée", "Die Liste konnte nicht geprüft werden", "Non è stato possibile verificare la lista", "No se pudo verificar la lista", "Nie udało się zweryfikować listy", "无法验证列表", "リストを検証できませんでした", "목록을 검증하지 못했습니다", "De lijst kon niet worden gecontroleerd", "Не удалось проверить список", "Не вдалося перевірити список", "Não foi possível verificar a lista"],
    "The list cannot be read": ["La liste est illisible", "Die Liste lässt sich nicht lesen", "Impossibile leggere la lista", "No se puede leer la lista", "Nie można odczytać listy", "无法读取列表", "リストを読めません", "목록을 읽을 수 없습니다", "De lijst kan niet worden gelezen", "Не удаётся прочитать список", "Не вдається прочитати список", "Não é possível ler a lista"],
    "The list that came is older than the one held": ["La liste reçue est plus ancienne que celle déjà gardée", "Die geladene Liste ist älter als die gespeicherte", "La lista ricevuta è più vecchia di quella salvata", "La lista recibida es más antigua que la guardada", "Pobrana lista jest starsza niż zapisana", "收到的列表比已保存的旧", "届いたリストは、保存してあるものより古いです", "받은 목록이 저장된 것보다 오래되었습니다", "De ontvangen lijst is ouder dan de bewaarde", "Полученный список старше сохранённого", "Отриманий список старіший за збережений", "A lista recebida é mais antiga do que a guardada"],
    "There is no list yet": ["Il n'y a pas encore de liste", "Es gibt noch keine Liste", "Non c'è ancora una lista", "Todavía no hay lista", "Nie ma jeszcze listy", "还没有列表", "リストはまだありません", "아직 목록이 없습니다", "Er is nog geen lijst", "Списка пока нет", "Списку поки немає", "Ainda não há lista"],
    "The list has not been read yet": ["La liste n'a pas encore été lue", "Die Liste wurde noch nicht gelesen", "La lista non è ancora stata letta", "La lista todavía no se ha leído", "Lista nie została jeszcze odczytana", "列表还没有读取", "リストはまだ読み込まれていません", "아직 목록을 읽지 않았습니다", "De lijst is nog niet gelezen", "Список ещё не прочитан", "Список ще не прочитано", "A lista ainda não foi lida"],
    "Update Perfect'OS to see this list": ["Mets à jour Perfect'OS pour voir cette liste", "Aktualisiere Perfect'OS, um diese Liste zu sehen", "Aggiorna Perfect'OS per vedere questa lista", "Actualiza Perfect'OS para ver esta lista", "Zaktualizuj Perfect'OS, żeby zobaczyć tę listę", "请更新 Perfect'OS 以查看此列表", "このリストを見るには、Perfect'OSをアップデートしてください", "이 목록을 보려면 Perfect'OS를 업데이트하세요", "Werk Perfect'OS bij om deze lijst te zien", "Обновите Perfect'OS, чтобы увидеть этот список", "Оновіть Perfect'OS, щоб побачити цей список", "Atualiza o Perfect'OS para veres esta lista"],
    "It is not in the list": ["Il n'est pas dans la liste", "Es steht nicht in der Liste", "Non è nella lista", "No está en la lista", "Nie ma tego na liście", "它不在列表中", "リストにありません", "목록에 없습니다", "Het staat niet in de lijst", "Его нет в списке", "Його немає в списку", "Não está na lista"],
    "* is not in the catalog": ["* n'est pas dans le catalogue", "* steht nicht im Katalog", "* non è nel catalogo", "* no está en el catálogo", "* nie ma w katalogu", "* 不在目录中", "*はカタログにありません", "*: 카탈로그에 없습니다", "* staat niet in de catalogus", "* нет в каталоге", "* немає в каталозі", "* não está no catálogo"],
    "No plug-in of the list is called that": ["Aucun plug-in de la liste ne porte ce nom", "Kein Plug-in der Liste heißt so", "Nessun plug-in della lista si chiama così", "Ningún plug-in de la lista se llama así", "Żadna wtyczka z listy tak się nie nazywa", "列表中没有叫这个名字的插件", "その名前のプラグインはリストにありません", "그런 이름의 플러그인은 목록에 없습니다", "Geen plug-in in de lijst heet zo", "В списке нет плагина с таким именем", "У списку немає плагіна з такою назвою", "Nenhum plug-in da lista tem esse nome"],
    "No module of the catalog is called that": ["Aucun module du catalogue ne porte ce nom", "Kein Modul des Katalogs heißt so", "Nessun modulo del catalogo si chiama così", "Ningún módulo del catálogo se llama así", "Żaden moduł z katalogu tak się nie nazywa", "目录中没有叫这个名字的模块", "その名前のモジュールはカタログにありません", "그런 이름의 모듈은 카탈로그에 없습니다", "Geen module in de catalogus heet zo", "В каталоге нет модуля с таким именем", "У каталозі немає модуля з такою назвою", "Nenhum módulo do catálogo tem esse nome"],
    "No module of the catalog or the card is called that": ["Aucun module du catalogue ou de la carte ne porte ce nom", "Kein Modul des Katalogs oder der Karte heißt so", "Nessun modulo del catalogo o della scheda si chiama così", "Ningún módulo del catálogo ni de la tarjeta se llama así", "Żaden moduł z katalogu ani z karty tak się nie nazywa", "目录和卡上都没有叫这个名字的模块", "その名前のモジュールは、カタログにもカードにもありません", "그런 이름의 모듈은 카탈로그에도 카드에도 없습니다", "Geen module in de catalogus of op de kaart heet zo", "Ни в каталоге, ни на карте нет модуля с таким именем", "Ні в каталозі, ні на карті немає модуля з такою назвою", "Nenhum módulo do catálogo ou do cartão tem esse nome"],
    "The download failed: ~": ["Le téléchargement a échoué : ~", "Der Download ist fehlgeschlagen: ~", "Il download non è riuscito: ~", "La descarga ha fallado: ~", "Pobieranie nie powiodło się: ~", "下载失败：~", "ダウンロードに失敗しました: ~", "다운로드하지 못했습니다: ~", "Downloaden mislukt: ~", "Не удалось скачать: ~", "Не вдалося завантажити: ~", "A transferência falhou: ~"],
    "Its download failed: ~": ["Son téléchargement a échoué : ~", "Der Download ist fehlgeschlagen: ~", "Il download non è riuscito: ~", "Su descarga ha fallado: ~", "Pobieranie nie powiodło się: ~", "下载失败：~", "ダウンロードに失敗しました: ~", "다운로드하지 못했습니다: ~", "Downloaden mislukt: ~", "Не удалось скачать: ~", "Не вдалося завантажити: ~", "A transferência falhou: ~"],
    "Its release.json could not be fetched: ~": ["Impossible de trouver sa dernière version : ~", "Die neueste Version ließ sich nicht finden: ~", "Impossibile trovare la sua ultima versione: ~", "No se pudo encontrar su última versión: ~", "Nie udało się znaleźć najnowszej wersji: ~", "无法找到它的最新版本：~", "最新バージョンを見つけられませんでした: ~", "최신 버전을 찾지 못했습니다: ~", "De nieuwste versie kon niet worden gevonden: ~", "Не удалось найти последнюю версию: ~", "Не вдалося знайти останню версію: ~", "Não foi possível encontrar a última versão: ~"],
    "The catalog names no download for it": ["Le catalogue ne donne pas de téléchargement pour lui", "Der Katalog nennt keinen Download dafür", "Il catalogo non indica nessun download", "El catálogo no indica ninguna descarga", "Katalog nie podaje pliku do pobrania", "目录中没有它的下载地址", "カタログにダウンロード先がありません", "카탈로그에 다운로드 주소가 없습니다", "De catalogus noemt er geen download voor", "В каталоге нет ссылки для скачивания", "У каталозі немає посилання для завантаження", "O catálogo não indica nenhuma transferência"],
    "Its download is larger than # MB": ["Son téléchargement dépasse # Mo", "Der Download ist größer als # MB", "Il download supera # MB", "Su descarga pasa de # MB", "Plik do pobrania ma ponad # MB", "它的下载超过 # MB", "ダウンロードが# MBを超えています", "다운로드가 # MB보다 큽니다", "De download is groter dan # MB", "Загрузка больше # МБ", "Завантаження більше за # МБ", "A transferência tem mais de # MB"],
    "Not the file the list names": ["Le fichier reçu n'est pas celui de la liste", "Das ist nicht die Datei aus der Liste", "Non è il file indicato nella lista", "No es el archivo que indica la lista", "To nie jest plik podany na liście", "收到的不是列表中的文件", "リストにあるファイルと違います", "목록에 있는 파일이 아닙니다", "Dit is niet het bestand uit de lijst", "Это не тот файл, что указан в списке", "Це не той файл, що вказаний у списку", "Não é o ficheiro indicado na lista"],
    "No answer": ["pas de réponse", "keine Antwort", "nessuna risposta", "sin respuesta", "brak odpowiedzi", "没有响应", "応答がありません", "응답 없음", "geen antwoord", "нет ответа", "немає відповіді", "sem resposta"],
    "Stopped": ["arrêté", "angehalten", "interrotto", "detenido", "zatrzymano", "已停止", "停止しました", "중지됨", "gestopt", "остановлено", "зупинено", "parado"],
    "The server answered #": ["le serveur a répondu #", "der Server hat mit # geantwortet", "il server ha risposto #", "el servidor respondió #", "serwer odpowiedział #", "服务器返回 #", "サーバーの応答: #", "서버 응답: #", "de server antwoordde #", "сервер ответил #", "сервер відповів #", "o servidor respondeu #"],
    "Nothing came for # s": ["rien n'est arrivé pendant # s", "# s lang kam nichts an", "non è arrivato nulla per # s", "no llegó nada durante # s", "nic nie przyszło przez # s", "# 秒内没有收到数据", "#秒間データが届きませんでした", "#초 동안 아무것도 오지 않았습니다", "er kwam # s lang niets binnen", "# с ничего не приходило", "# с нічого не надходило", "não chegou nada durante # s"],
    "Could not resolve host: *": ["pas d'accès à internet (* est introuvable)", "kein Internet (* nicht gefunden)", "niente internet (* non trovato)", "sin internet (no se encuentra *)", "brak internetu (nie znaleziono *)", "无法上网（找不到 *）", "インターネットにつながりません（*が見つかりません）", "인터넷에 연결되지 않습니다 (*: 찾을 수 없음)", "geen internet (* niet gevonden)", "нет интернета (* не найден)", "немає інтернету (* не знайдено)", "sem internet (* não encontrado)"],
    "Failed to connect to *": ["connexion impossible à *", "keine Verbindung zu *", "impossibile collegarsi a *", "no se pudo conectar con *", "nie udało się połączyć z *", "无法连接到 *", "接続できません: *", "연결하지 못했습니다: *", "geen verbinding met *", "не удалось подключиться к *", "не вдалося підключитися до *", "não foi possível ligar a *"],
    "Connection timed out after # milliseconds": ["pas de réponse après # ms", "keine Antwort nach # ms", "nessuna risposta dopo # ms", "sin respuesta tras # ms", "brak odpowiedzi po # ms", "# 毫秒后仍没有响应", "#ミリ秒待っても応答がありません", "#밀리초 동안 응답 없음", "geen antwoord na # ms", "нет ответа за # мс", "немає відповіді за # мс", "sem resposta após # ms"],
    "Timeout was reached": ["pas de réponse à temps", "keine Antwort in der Zeit", "nessuna risposta in tempo", "sin respuesta a tiempo", "brak odpowiedzi na czas", "响应超时", "時間内に応答がありませんでした", "시간 안에 응답이 없었습니다", "geen antwoord op tijd", "время ожидания истекло", "час очікування вийшов", "sem resposta a tempo"],
    "The MPC's clock says *, so no certificate can be checked; it is set once the internet is reached": ["L'horloge du sampleur indique *, donc aucun certificat ne peut être vérifié ; elle se règle dès qu'il a internet", "Die Uhr des MPC steht auf *, daher lässt sich kein Zertifikat prüfen; sie stellt sich, sobald er Internet hat", "L'orologio dell'MPC segna *, quindi nessun certificato si può verificare; si regola appena c'è internet", "El reloj del MPC marca *, así que no se puede comprobar ningún certificado; se ajusta en cuanto hay internet", "Zegar MPC pokazuje *, więc nie można sprawdzić certyfikatu; ustawi się, gdy będzie internet", "MPC 的时钟显示 *，所以无法检查证书；连上网络后它会自动校准", "MPCの時計が*になっているため、証明書を確認できません。インターネットにつながると時計が合います", "MPC의 시계가 *(으)로 되어 있어 인증서를 확인할 수 없습니다. 인터넷에 연결되면 시계가 맞춰집니다", "De klok van de MPC staat op *, dus geen certificaat kan worden gecontroleerd; ze wordt gelijkgezet zodra er internet is", "Часы MPC показывают *, поэтому сертификат проверить нельзя; они настроятся, когда появится интернет", "Годинник MPC показує *, тому сертифікат перевірити не можна; він налаштується, коли з’явиться інтернет", "O relógio da MPC marca *, por isso nenhum certificado pode ser verificado; acerta-se quando houver internet"],
    "* needs *, which did not install: ~": ["* a besoin de *, qui ne s'est pas installé : ~", "* braucht *, das nicht installiert wurde: ~", "* ha bisogno di *, che non si è installato: ~", "* necesita *, que no se instaló: ~", "* potrzebuje *, a instalacja się nie udała: ~", "* 需要 *，但它没有装上：~", "*には*が必要ですが、インストールできませんでした: ~", "*에 필요한 항목을 설치하지 못했습니다. *: ~", "* heeft * nodig, en dat is niet geïnstalleerd: ~", "Для * нужен *, а он не установился: ~", "Для * потрібен *, а він не встановився: ~", "* precisa de *, que não foi instalado: ~"],
    "* is needed by *: remove it first": ["* est nécessaire à * : supprime d'abord ce dernier", "* wird von * gebraucht: Entferne das zuerst", "* serve a *: rimuovi prima quello", "* lo necesita *: quita antes ese", "* jest potrzebne dla *: usuń najpierw to drugie", "* 被 * 需要：请先删除后者", "*は*が必要としています。先にそちらを削除してください", "*: 다른 항목에 필요합니다 (*). 먼저 그것을 삭제하세요", "* is nodig voor *: verwijder dat eerst", "* нужен для *: сначала удалите второй", "* потрібен для *: спершу видаліть другий", "* é necessário para *: remove primeiro esse"],
    "* is needed by *: remove those first": ["* est nécessaire à * : supprime-les d'abord", "* wird von * gebraucht: Entferne diese zuerst", "* serve a *: rimuovi prima quelli", "* lo necesitan *: quita antes esos", "* jest potrzebne dla *: usuń je najpierw", "* 被 * 需要：请先删除它们", "*は*が必要としています。先にそれらを削除してください", "*: 다른 항목에 필요합니다 (*). 먼저 그것들을 삭제하세요", "* is nodig voor *: verwijder die eerst", "* нужен для *: сначала удалите их", "* потрібен для *: спершу видаліть їх", "* é necessário para *: remove primeiro esses"],
    "* is not installed": ["* n'est pas installé", "* ist nicht installiert", "* non è installato", "* no está instalado", "Nie zainstalowano: *", "* 没有安装", "*はインストールされていません", "*: 설치되어 있지 않습니다", "* is niet geïnstalleerd", "Не установлено: *", "Не встановлено: *", "* não está instalado"],
    "Its panel is missing": ["Son panneau manque", "Sein Panel fehlt", "Manca il suo pannello", "Falta su panel", "Brakuje jego panelu", "缺少它的面板", "専用のパネルがありません", "전용 패널이 없습니다", "Zijn paneel ontbreekt", "Нет его панели", "Немає його панелі", "Falta o seu painel"],
    "* is installed, but its panel is missing": ["* est installé, mais son panneau manque", "* ist installiert, aber sein Panel fehlt", "* è installato, ma manca il suo pannello", "* está instalado, pero falta su panel", "Zainstalowano *, ale brakuje panelu", "* 已安装，但缺少它的面板", "*はインストールされましたが、専用のパネルがありません", "* 설치됨, 하지만 전용 패널이 없습니다", "* is geïnstalleerd, maar zijn paneel ontbreekt", "* установлен, но нет его панели", "* встановлено, але немає його панелі", "* está instalado, mas falta o seu painel"],
    "* is installed, but its panel is missing: ~": ["* est installé, mais son panneau manque : ~", "* ist installiert, aber sein Panel fehlt: ~", "* è installato, ma manca il suo pannello: ~", "* está instalado, pero falta su panel: ~", "Zainstalowano *, ale brakuje panelu: ~", "* 已安装，但缺少它的面板：~", "*はインストールされましたが、専用のパネルがありません: ~", "* 설치됨, 하지만 전용 패널이 없습니다: ~", "* is geïnstalleerd, maar zijn paneel ontbreekt: ~", "* установлен, но нет его панели: ~", "* встановлено, але немає його панелі: ~", "* está instalado, mas falta o seu painel: ~"],
    "* is installed, but its panel was not updated": ["* est installé, mais son panneau n'a pas été mis à jour", "* ist installiert, aber sein Panel wurde nicht aktualisiert", "* è installato, ma il suo pannello non è stato aggiornato", "* está instalado, pero su panel no se ha actualizado", "Zainstalowano *, ale panel nie został zaktualizowany", "* 已安装，但它的面板没有更新", "*はインストールされましたが、専用のパネルはアップデートされていません", "* 설치됨, 하지만 전용 패널은 업데이트되지 않았습니다", "* is geïnstalleerd, maar zijn paneel is niet bijgewerkt", "* установлен, но его панель не обновлена", "* встановлено, але його панель не оновлено", "* está instalado, mas o seu painel não foi atualizado"],
    "* is installed, but its panel was not updated: ~": ["* est installé, mais son panneau n'a pas été mis à jour : ~", "* ist installiert, aber sein Panel wurde nicht aktualisiert: ~", "* è installato, ma il suo pannello non è stato aggiornato: ~", "* está instalado, pero su panel no se ha actualizado: ~", "Zainstalowano *, ale panel nie został zaktualizowany: ~", "* 已安装，但它的面板没有更新：~", "*はインストールされましたが、専用のパネルはアップデートされていません: ~", "* 설치됨, 하지만 전용 패널은 업데이트되지 않았습니다: ~", "* is geïnstalleerd, maar zijn paneel is niet bijgewerkt: ~", "* установлен, но его панель не обновлена: ~", "* встановлено, але його панель не оновлено: ~", "* está instalado, mas o seu painel não foi atualizado: ~"],
    "Its Python is not on the card (installed by an earlier Perfect'OS, or copied there): install it again, and it comes with it, for searches and plays": ["Son Python n'est pas sur la carte (module installé par un ancien Perfect'OS, ou copié à la main) : réinstalle le module, Python viendra avec, pour chercher et jouer", "Sein Python ist nicht auf der Karte (von einem älteren Perfect'OS installiert oder dorthin kopiert): Installiere es neu, dann kommt Python mit, zum Suchen und Spielen", "Il suo Python non è sulla scheda (installato da un vecchio Perfect'OS, o copiato lì): installalo di nuovo, e Python arriva con lui, per cercare e suonare", "Su Python no está en la tarjeta (lo instaló un Perfect'OS anterior, o se copió ahí): instálalo otra vez y Python vendrá con él, para buscar y tocar", "Na karcie nie ma jego Pythona (moduł zainstalował starszy Perfect'OS albo został skopiowany): zainstaluj go ponownie, a Python przyjdzie razem z nim, do szukania i grania", "卡上没有它的 Python（由旧版 Perfect'OS 安装，或是手动复制的）：重新安装它，Python 会一起装上，用来搜索和播放", "専用のPythonがカードにありません（前のPerfect'OSでインストールしたか、コピーしたもの）。もう一度インストールするとPythonも入り、検索と再生ができます", "전용 Python이 카드에 없습니다 (이전 Perfect'OS로 설치했거나 직접 복사함). 다시 설치하면 Python도 함께 설치되어 검색과 재생이 됩니다", "Zijn Python staat niet op de kaart (geïnstalleerd door een oudere Perfect'OS, of erheen gekopieerd): installeer hem opnieuw, dan komt Python mee, om te zoeken en te spelen", "Его Python нет на карте (модуль установлен прежним Perfect'OS или скопирован): установите его снова, и Python установится вместе с ним, для поиска и игры", "Його Python немає на карті (модуль встановив попередній Perfect'OS або його скопійовано): встановіть його знову, і Python встановиться разом із ним, для пошуку та гри", "O seu Python não está no cartão (instalado por um Perfect'OS anterior, ou copiado para lá): instala-o outra vez e o Python vem com ele, para pesquisar e tocar"],
    "Perfect'OS does not host * modules": ["Perfect'OS ne prend pas en charge les modules de type *", "Perfect'OS unterstützt keine Module der Art *", "Perfect'OS non supporta i moduli di tipo *", "Perfect'OS no admite módulos de tipo *", "Perfect'OS nie obsługuje modułów typu *", "Perfect'OS 不支持 * 类型的模块", "Perfect'OSは*タイプのモジュールに対応していません", "Perfect'OS가 지원하지 않는 모듈 종류입니다: *", "Perfect'OS ondersteunt geen modules van het type *", "Perfect'OS не поддерживает модули типа *", "Perfect'OS не підтримує модулі типу *", "O Perfect'OS não suporta módulos do tipo *"],
    "Needs Schwung * or later; Perfect'OS carries Schwung *": ["Demande Schwung * ou plus récent ; Perfect'OS contient Schwung *", "Braucht Schwung * oder neuer; Perfect'OS enthält Schwung *", "Richiede Schwung * o più recente; Perfect'OS contiene Schwung *", "Necesita Schwung * o más reciente; Perfect'OS incluye Schwung *", "Wymaga Schwung * lub nowszego; Perfect'OS zawiera Schwung *", "需要 Schwung * 或更新版本；Perfect'OS 自带的是 Schwung *", "Schwung *以降が必要です。Perfect'OSに入っているのはSchwung *です", "Schwung * 이상이 필요합니다. Perfect'OS에 든 것은 Schwung *입니다", "Vereist Schwung * of nieuwer; Perfect'OS bevat Schwung *", "Нужен Schwung * или новее; в Perfect'OS входит Schwung *", "Потрібен Schwung * або новіший; у Perfect'OS входить Schwung *", "Precisa de Schwung * ou mais recente; o Perfect'OS traz Schwung *"],
    "It crashes Perfect'OS a moment after sound goes through it": ["Il fait planter Perfect'OS un instant après y avoir fait passer du son", "Es bringt Perfect'OS zum Absturz, kurz nachdem Ton hindurchgeht", "Blocca Perfect'OS un momento dopo che ci passa il suono", "Bloquea Perfect'OS un momento después de que pase sonido por él", "Zawiesza Perfect'OS chwilę po tym, jak przejdzie przez niego dźwięk", "声音经过它片刻后，会让 Perfect'OS 崩溃", "音を通すと、少しあとにPerfect'OSが落ちます", "소리가 지나가면 잠시 후 Perfect'OS가 멈춥니다", "Het laat Perfect'OS crashen kort nadat er geluid doorheen gaat", "Он вызывает сбой Perfect'OS вскоре после того, как через него пойдёт звук", "Він спричиняє збій Perfect'OS невдовзі після того, як через нього піде звук", "Faz o Perfect'OS falhar um momento depois de passar som por ele"],
    "It finds the phone it plays from on the network the device itself is on; the MPC's only network is the USB-C cable to your computer, where no phone can be": ["Il cherche le téléphone à écouter sur le même réseau que lui ; le seul réseau du sampleur est le câble USB-C vers ton ordinateur, où il n'y a pas de téléphone", "Es sucht das Handy, von dem es spielt, in seinem eigenen Netzwerk; das einzige Netzwerk des MPC ist das USB-C-Kabel zu deinem Computer, und dort ist kein Handy", "Cerca il telefono da cui suonare nella sua stessa rete; l'unica rete dell'MPC è il cavo USB-C verso il computer, dove non ci sono telefoni", "Busca el teléfono del que toca en su misma red; la única red del MPC es el cable USB-C a tu ordenador, donde no hay ningún teléfono", "Szuka telefonu, z którego gra, we własnej sieci; jedyna sieć MPC to kabel USB-C do komputera, a tam nie ma telefonu", "它要在设备所在的网络上找到播放用的手机；MPC 唯一的网络是连到电脑的 USB-C 线，那里不会有手机", "再生元の電話を同じネットワークから探しますが、MPCのネットワークはパソコンへのUSB-Cケーブルだけで、そこに電話はありません", "재생할 휴대폰을 같은 네트워크에서 찾는데, MPC의 네트워크는 컴퓨터로 가는 USB-C 케이블뿐이라 휴대폰이 없습니다", "Het zoekt de telefoon waarvan het speelt op zijn eigen netwerk; het enige netwerk van de MPC is de USB-C-kabel naar je computer, en daar is geen telefoon", "Он ищет телефон для воспроизведения в своей сети; единственная сеть MPC — кабель USB-C к компьютеру, и телефона там нет", "Він шукає телефон для відтворення у своїй мережі; єдина мережа MPC — кабель USB-C до комп’ютера, і телефона там немає", "Procura o telefone de onde toca na sua própria rede; a única rede da MPC é o cabo USB-C para o computador, onde não há telefones"],
    "It needs the AirPlay helper the Move has (Avahi), which the MPC doesn't have": ["Il a besoin d'un service AirPlay que le Move a (Avahi), mais pas le sampleur", "Es braucht den AirPlay-Dienst des Move (Avahi), den der MPC nicht hat", "Ha bisogno del servizio AirPlay del Move (Avahi), che l'MPC non ha", "Necesita el servicio AirPlay que tiene el Move (Avahi), y el MPC no lo tiene", "Potrzebuje usługi AirPlay z Move (Avahi), której MPC nie ma", "它需要 Move 上的 AirPlay 服务（Avahi），而 MPC 没有", "MoveにあるAirPlay用のサービス（Avahi）が必要ですが、MPCにはありません", "Move에 있는 AirPlay 서비스(Avahi)가 필요한데, MPC에는 없습니다", "Het heeft de AirPlay-dienst van de Move (Avahi) nodig, die de MPC niet heeft", "Ему нужна служба AirPlay, которая есть в Move (Avahi), но не в MPC", "Йому потрібна служба AirPlay, яка є в Move (Avahi), але не в MPC", "Precisa do serviço AirPlay que o Move tem (Avahi) e a MPC não tem"],
    "That is too long for a key or a token": ["C'est trop long pour une clé ou un jeton", "Das ist zu lang für einen Schlüssel oder ein Token", "È troppo lungo per una chiave o un token", "Es demasiado largo para una clave o un token", "To za długie jak na klucz lub token", "这对密钥或令牌来说太长", "キーやトークンとしては長すぎます", "키나 토큰으로는 너무 깁니다", "Dat is te lang voor een sleutel of token", "Слишком длинно для ключа или токена", "Задовго для ключа чи токена", "É demasiado longo para uma chave ou um token"],
  };

  // ---- English into the language chosen

  const NUMBER = "(\\d+(?:\\.\\d+)*)", NAME = "((?:(?!\\. )[^])+?)", SAID = "([^]+)"; // #, * and ~
  const MARK = /[#*~]/;
  const plain = t => t.replace(/[.+?^${}()|[\]\\\/]/g, "\\$&");

  let at = -1;           // the language's place in LANGS; -1: English, nothing to do
  let exact = new Map(); // a scope ("" for anywhere): English => the word
  let shapes = [];       // those with # * or ~, the most words first: {scope, re, marks, to}

  function choose(lang) {
    at = LANGS.indexOf(String(lang || "").toLowerCase().split("-")[0]);
    exact = new Map([["", new Map()]]);
    shapes = [];
    if (at < 0) return false;
    for (const key of Object.keys(WORDS)) {
      const scoped = /^@(\S+) ([^]+)$/.exec(key), scope = scoped ? scoped[1] : "", from = scoped ? scoped[2] : key, to = WORDS[key][at];
      if (!MARK.test(from)) {
        if (!exact.has(scope)) exact.set(scope, new Map());
        exact.get(scope).set(from, to);
        continue;
      }
      const re = plain(from).replace(/[#*~]/g, m => m === "#" ? NUMBER : m === "*" ? NAME : SAID);
      shapes.push({scope, re: new RegExp("^" + re + "$"), marks: from.match(/[#*~]/g), named: from.endsWith("*"), to, size: from.replace(/[#*~]/g, "").length});
    }
    shapes.sort((a, b) => b.size - a.size || (a.scope ? 0 : 1) - (b.scope ? 0 : 1));
    return true;
  }

  const stop = () => LANGS[at] === "zh" || LANGS[at] === "ja" ? "。" : ".";
  const capital = c => !!c && c !== c.toLowerCase();
  const space = () => LANGS[at] === "zh" || LANGS[at] === "ja" ? "" : " ";

  // One entry of the table, or null.
  function entry(text, scopes) {
    for (const scope of [...scopes, ""]) {
      const words = exact.get(scope);
      if (words && words.has(text)) return words.get(text);
    }
    for (const shape of shapes) {
      if (shape.scope && !scopes.includes(shape.scope)) continue;
      const got = shape.re.exec(text);
      if (!got || (shape.named && text.endsWith("."))) continue; // that stop ends the sentence, not the name: say() takes it off
      let n = 0;
      return shape.to.replace(/[#*~]/g, () => { const mark = shape.marks[n], part = got[++n]; return mark === "~" ? listed(part, scopes) : part; });
    }
    return null;
  }

  // Words of the page or the MPC, as the table has them, or null: as they are; as a reason (a capital, no full stop); a
  // sentence after another; several reasons ("Dexed: the card was lent; Braids: ...").
  function say(text, scopes = [], alone = false) { // alone: this sentence only, not cut further
    const whole = entry(text, scopes);
    if (whole !== null) return whole;
    const ends = text.endsWith("."), bare = ends ? text.slice(0, -1) : text;
    const small = /^[a-z]/.test(bare);
    const reason = bare ? entry(bare[0].toUpperCase() + bare.slice(1), scopes) : null;
    if (reason !== null) {
      // in the middle of a sentence: no capital, but for German's and for a name's (Perfect'OS, MPC, SD)
      const said = small && LANGS[at] !== "de" && !/^(?:Perfect|Schwung)/.test(reason) && !capital(reason[1]) ? reason[0].toLowerCase() + reason.slice(1)
        : !small && ends ? reason[0].toUpperCase() + reason.slice(1) : reason;
      return said + (ends && !/[.。!?？]$/.test(said) ? stop() : "");
    }
    if (alone) return null;
    for (let i = text.search(/[.?] /); i >= 0 && i < text.length - 2;) {
      const first = say(text.slice(0, i + 1), scopes, true);
      if (first !== null) {
        const rest = text.slice(i + 2);
        return first + space() + (say(rest, scopes) || rest);
      }
      const next = text.slice(i + 1).search(/[.?] /);
      i = next < 0 ? -1 : i + 1 + next;
    }
    const several = text.split("; ");
    if (several.length > 1) {
      const parts = several.map(part => say(part, scopes));
      return parts.some(part => part !== null) ? parts.map((part, i) => part === null ? several[i] : part).join(LANGS[at] === "fr" ? " ; " : "; ") : null;
    }
    const named = /^([^:]+): ([^]+)$/.exec(text);
    const why = named ? say(named[2], scopes) : null;
    return why === null ? null : named[1] + (LANGS[at] === "fr" ? " : " : ": ") + why;
  }

  // What a ~ caught: known words, or a list of them ("install Dexed, update all"), else as it came.
  function listed(text, scopes) {
    text = text.replace(/^(?:Could|Failed|Connection|Timeout) /, first => first.toLowerCase()); // curl's, after a colon here
    const parts = text.split(", ").map(part => say(part, scopes));
    if (parts.length > 1 && !parts.includes(null)) return parts.join(LANGS[at] === "zh" || LANGS[at] === "ja" ? "、" : ", ");
    const whole = say(text, scopes);
    return whole === null ? text : whole;
  }

  // A text as the page has it, the spaces around it kept.
  function translate(text, scopes = []) {
    if (at < 0 || !/[A-Za-z#]/.test(text)) return text;
    const [, before, words, after] = /^(\s*)([^]*?)(\s*)$/.exec(text);
    const said = words ? say(words, scopes) : null;
    return said === null ? text : before + said + after;
  }

  // ---- The page

  // What comes from the list or the catalog, never changed: names, authors, descriptions, groups, folders, a setting's
  // label; and the details that are names (by their English term).
  const THEIRS = ["name", "author", "mod-desc", "sub-name", "sub-count", "pad-count", "group-count"];
  const NAMES = ["Tags", "Author", "Installs first", "Released"];
  const ATTRIBUTES = ["placeholder", "aria-label", "title"];

  const put = new WeakMap();   // a text node: {from, now}, the English it had and what was put there
  const putIn = new WeakMap(); // an element: the same by attribute

  const tag = e => e.tagName.toLowerCase();
  const classes = e => String(e.getAttribute("class") || (typeof e.className === "string" ? e.className : "")).split(/\s+/).filter(Boolean);
  const english = node => node ? (put.has(node) ? put.get(node).from : node.data) : "";

  function theirs(e) {
    if (["svg", "code", "script", "style", "label"].includes(tag(e)) && !classes(e).some(c => c === "drop" || c === "search")) return true;
    if (classes(e).some(c => THEIRS.includes(c))) return true;
    if (tag(e) === "dd") { // its term, just before it
      const [term] = e.parentElement.childNodes;
      return !!term && term !== e && NAMES.includes(english(term.childNodes[0]));
    }
    return false;
  }

  function write(node, from, now) {
    put.set(node, {from, now});
    if (node.data !== now) node.data = now;
  }
  function text(node, scopes) {
    const was = put.get(node);
    if (was && was.now === node.data) return; // what was put here
    write(node, node.data, translate(node.data, scopes));
  }

  // A line in pieces (<strong>, <kbd>, <a> in it), found whole: true once its pieces are written.
  function pieces(e) {
    if (!["li", "p"].includes(tag(e)) || classes(e).includes("mod")) return false;
    const nodes = [];
    const walk = n => { for (const c of n.childNodes) c.nodeType === 3 ? c.data.trim() && nodes.push(c) : c.nodeType === 1 && walk(c); };
    walk(e);
    if (nodes.length < 2) return false;
    const to = exact.get("").get(nodes.map(english).join("|").trim());
    if (!to) return false;
    to.split("|").forEach((piece, i) => write(nodes[i], english(nodes[i]), piece));
    return true;
  }

  function attributes(e) {
    const was = putIn.get(e) || {};
    for (const name of ATTRIBUTES) {
      const value = e.getAttribute(name);
      if (!value || was[name] === value) continue;
      const now = translate(value, classes(e));
      was[name] = now;
      if (now !== value) e.setAttribute(name, now);
    }
    putIn.set(e, was);
  }

  // The page's own links, to the same page in this language.
  function link(e) {
    const own = /^(https?:\/\/[^/]+)?\/(files#[^]*|modules)$/.exec(String(e.href || ""));
    if (!own || LANGS[at] === "fr") return; // French is at /files and /modules
    const here = typeof location === "undefined" ? "" : location.origin;
    if (own[1] && own[1] !== here && own[1] !== "http://perfectos.local") return; // another site's
    e.href = (own[1] || "") + "/" + LANGS[at] + "/" + own[2];
  }

  function dress(node) {
    if (node.nodeType === 3) {
      const e = node.parentElement;
      for (let up = e; up; up = up.parentElement) if (theirs(up)) return;
      if (e) text(node, [...classes(e), tag(e)]);
    } else if (node.nodeType === 1) {
      for (let up = node.parentElement; up; up = up.parentElement) if (theirs(up)) return;
      inside(node);
    }
  }
  function inside(e) {
    if (theirs(e)) return;
    attributes(e);
    if (tag(e) === "a") link(e);
    if (pieces(e)) return;
    const scopes = [...classes(e), tag(e)];
    for (const c of [...e.childNodes]) c.nodeType === 3 ? text(c, scopes) : c.nodeType === 1 && inside(c);
  }

  let watching = null;
  function start(lang = document.documentElement.lang) {
    if (watching) watching.disconnect();
    watching = null;
    const root = document.getElementById("modules");
    if (!choose(lang) || !root) return;
    dress(root);
    // What modules.js writes from here on, put in the language before it is painted. What this writes comes back here
    // too, and is known (`put`, `putIn`): nothing is written twice.
    watching = new MutationObserver(changes => {
      for (const change of changes) {
        if (change.type === "childList") change.addedNodes.forEach(dress);
        else if (change.type === "characterData") dress(change.target);
        else attributes(change.target);
      }
    });
    watching.observe(root, {childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ATTRIBUTES});
  }

  document.addEventListener("DOMContentLoaded", () => start()); // before modules.js's own: this script comes first
  globalThis.modulesWords = {LANGS, WORDS, choose, translate, start}; // for tests/modules_words.js
})();
