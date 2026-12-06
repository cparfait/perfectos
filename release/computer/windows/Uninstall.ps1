# SPDX-License-Identifier: AGPL-3.0-only
# Perfect'OS : retire l'ouverture automatique de la page du sampleur (Windows).
param([string]$Dossier = (Join-Path $env:LOCALAPPDATA 'PerfectOS'))
Unregister-ScheduledTask -TaskName "Perfect'OS - page au branchement" -Confirm:$false -ErrorAction SilentlyContinue
foreach ($f in 'open-perfectos.ps1', 'derniere-ouverture.txt', 'journal.txt') {
    Remove-Item -Path (Join-Path $Dossier $f) -Force -ErrorAction SilentlyContinue
}
if ((Test-Path $Dossier) -and -not (Get-ChildItem $Dossier -Force)) { Remove-Item $Dossier -Force }
Write-Host ''
Write-Host "C'est retiré. / Removed."
