#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-only
# Perfect'OS : retire l'ouverture automatique de la page du sampleur (Mac).
launchctl bootout "gui/$(id -u)/local.perfectos.page" 2>/dev/null || true
rm -f "$HOME/Library/LaunchAgents/local.perfectos.page.plist"
DIR="$HOME/Library/Application Support/PerfectOS"
rm -f "$DIR/open-perfectos.sh" "$DIR/opened" "$DIR/journal.txt"
rmdir "$DIR" 2>/dev/null || true
echo
echo "C'est retiré. / Removed."
