Perfect'OS - open the sampler's page when it is plugged in
==========================================================

Français plus bas.

Perfect'OS has a web page (http://perfectos.local, or http://192.168.155.1):
Beat-Train, Song to Kit, updates, files. These installers make your computer
open it by itself each time you plug the MPC Sample in over USB, once
Perfect'OS answers. They install nothing on the MPC, need no administrator
password, and the uninstaller removes everything.

Windows
  Open the "windows" folder and double-click Install.cmd. If Windows says it
  protected your PC: More info, then Run anyway. To remove: Uninstall.cmd.
  It adds a task, "Perfect'OS - page au branchement", that runs when a
  network connects; the script lives in %LOCALAPPDATA%\PerfectOS.

Mac
  Open Terminal, type  sh  and a space, drag Install.command from the "mac"
  folder onto the window, then press Return. (Or right-click Install.command,
  Open, then Open again.) To remove: the same with Uninstall.command.
  It adds a login agent, local.perfectos.page, that looks every 10 seconds
  whether the MPC's USB network is there; the script lives in
  ~/Library/Application Support/PerfectOS.

Without installing anything, http://perfectos.local in any browser works too.


Français
--------

Perfect'OS a une page web (http://perfectos.local, ou http://192.168.155.1) :
Beat-Train, Morceau → Kit, mises à jour, fichiers. Ces installeurs font
ouvrir cette page par l'ordinateur à chaque fois que tu branches le
sampleur en USB, dès que Perfect'OS répond. Rien n'est installé sur le
sampleur, aucun mot de passe administrateur n'est demandé, et le
désinstalleur retire tout.

Windows
  Ouvre le dossier « windows » et double-clique sur Install.cmd. Si Windows
  dit avoir protégé ton PC : Informations complémentaires, puis Exécuter
  quand même. Pour retirer : Uninstall.cmd.
  Il ajoute une tâche, « Perfect'OS - page au branchement », lancée quand un
  réseau se connecte ; le script est dans %LOCALAPPDATA%\PerfectOS.

Mac
  Ouvre le Terminal, tape  sh  puis une espace, glisse Install.command (dossier
  « mac ») sur la fenêtre, puis appuie sur Entrée. (Ou clic droit sur
  Install.command, Ouvrir, puis Ouvrir encore.) Pour retirer : pareil avec
  Uninstall.command.
  Il ajoute un agent, local.perfectos.page, qui regarde toutes les 10
  secondes si le réseau USB du sampleur est là ; le script est dans
  ~/Library/Application Support/PerfectOS.

Sans rien installer, http://perfectos.local dans le navigateur marche aussi.
