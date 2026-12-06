# SPDX-License-Identifier: AGPL-3.0-only
# Perfect'OS : ouvre la page du sampleur quand on le branche en USB (Windows).
# Lancé par la tâche « Perfect'OS - page au branchement » (Install.cmd) quand un réseau se connecte.
# Opens the sampler's page when it is plugged in over USB; run by the task Install.cmd sets up.
$adresse = 'http://192.168.155.1'
$marque  = Join-Path $PSScriptRoot 'derniere-ouverture.txt'
$journal = Join-Path $PSScriptRoot 'journal.txt'
function Note($t) { Add-Content -Path $journal -Value "$(Get-Date -Format s) $t" }

# Le réseau USB du sampleur est en 192.168.155.x ; sinon c'est un autre réseau : rien à faire.
$usb = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object { $_.IPAddress -like '192.168.155.*' }
if (-not $usb) { exit }
Note 'sampleur branché'

# Une seule ouverture par branchement : pas deux fois en moins de 2 minutes.
if ((Test-Path $marque) -and ((Get-Date) - (Get-Item $marque).LastWriteTime -lt [TimeSpan]::FromMinutes(2))) { exit }

# Perfect'OS met quelques secondes à répondre : jusqu'à 60 s d'attente.
for ($i = 0; $i -lt 20; $i++) {
    try {
        if ((Invoke-WebRequest -Uri "$adresse/status" -UseBasicParsing -TimeoutSec 3).StatusCode -eq 200) {
            Set-Content -Path $marque -Value (Get-Date -Format o)
            Note 'page ouverte'
            Start-Process $adresse
            exit
        }
    } catch {}
    Start-Sleep -Seconds 3
}
Note 'Perfect''OS ne répond pas'
