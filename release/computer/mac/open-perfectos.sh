#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-only
# Perfect'OS : ouvre la page du sampleur quand on le branche en USB (Mac).
# Lancé toutes les 10 s par l'agent local.perfectos.page (Install.command) ; ne fait rien sans le sampleur.
# Opens the sampler's page when it is plugged in over USB; run every 10 s by the agent Install.command sets up.
URL=http://192.168.155.1
DIR="$HOME/Library/Application Support/PerfectOS"
MARK="$DIR/opened" # là tant que le sampleur reste branché : une seule ouverture par branchement
LOG="$DIR/journal.txt"
note() { echo "$(date '+%Y-%m-%dT%H:%M:%S') $1" >> "$LOG"; }

# Le réseau USB du sampleur est en 192.168.155.x ; débranché, la prochaine fois rouvrira la page.
if ! /sbin/ifconfig | grep -q 'inet 192\.168\.155\.'; then rm -f "$MARK"; exit 0; fi
[ -f "$MARK" ] && exit 0
note "sampleur branché"
# Perfect'OS met quelques secondes à répondre : jusqu'à 60 s d'attente.
i=0
while [ "$i" -lt 20 ]; do
    if [ "$(/usr/bin/curl -s -m 3 -o /dev/null -w '%{http_code}' "$URL/status")" = 200 ]; then
        touch "$MARK"
        note "page ouverte"
        /usr/bin/open "$URL"
        exit 0
    fi
    sleep 3
    i=$((i + 1))
done
note "Perfect'OS ne répond pas"
