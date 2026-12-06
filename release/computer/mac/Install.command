#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-only
# Perfect'OS : installe l'ouverture automatique de la page du sampleur au branchement USB (Mac).
# Copie open-perfectos.sh dans ~/Library/Application Support/PerfectOS et le fait lancer toutes les 10 s par un
# agent à ton nom (~/Library/LaunchAgents). Sans mot de passe administrateur. Uninstall.command retire tout.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
DIR="$HOME/Library/Application Support/PerfectOS"
AGENT="$HOME/Library/LaunchAgents/local.perfectos.page.plist"
mkdir -p "$DIR" "$HOME/Library/LaunchAgents"
cp "$HERE/open-perfectos.sh" "$DIR/open-perfectos.sh"
chmod 755 "$DIR/open-perfectos.sh"
cat > "$AGENT" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>local.perfectos.page</string>
  <key>ProgramArguments</key><array><string>/bin/sh</string><string>$DIR/open-perfectos.sh</string></array>
  <key>StartInterval</key><integer>10</integer>
  <key>RunAtLoad</key><true/>
</dict>
</plist>
PLIST
launchctl bootout "gui/$(id -u)/local.perfectos.page" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$AGENT"
echo
echo "C'est installé. Branche le sampleur en USB : sa page s'ouvre dans le navigateur."
echo "Installed. Plug the sampler in over USB: its page opens in the browser."
echo "Pour retirer / To remove: Uninstall.command"
