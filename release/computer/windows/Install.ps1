# SPDX-License-Identifier: AGPL-3.0-only
# Perfect'OS : installe l'ouverture automatique de la page du sampleur au branchement USB (Windows).
# Copie open-perfectos.ps1 dans le dossier de l'utilisateur et crée une tâche Windows à son nom.
# Sans droits d'administrateur. Uninstall.cmd retire tout.
param([string]$Dossier = (Join-Path $env:LOCALAPPDATA 'PerfectOS'))
$ErrorActionPreference = 'Stop'
$tache = "Perfect'OS - page au branchement"

New-Item -ItemType Directory -Force -Path $Dossier | Out-Null
$script = Join-Path $Dossier 'open-perfectos.ps1'
Copy-Item -Path (Join-Path $PSScriptRoot 'open-perfectos.ps1') -Destination $script -Force
Unblock-File -Path $script -ErrorAction SilentlyContinue # téléchargé : Windows le bloquerait

$moi = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
$esc = [System.Security.SecurityElement]
$xml = @"
<?xml version="1.0" encoding="UTF-16"?>
<Task version="1.4" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
  <RegistrationInfo><Description>Perfect'OS : ouvre la page du sampleur (http://192.168.155.1) quand on le branche en USB.</Description></RegistrationInfo>
  <Triggers>
    <EventTrigger>
      <Enabled>true</Enabled>
      <Subscription>&lt;QueryList&gt;&lt;Query Id="0" Path="Microsoft-Windows-NetworkProfile/Operational"&gt;&lt;Select Path="Microsoft-Windows-NetworkProfile/Operational"&gt;*[System[(EventID=10000)]]&lt;/Select&gt;&lt;/Query&gt;&lt;/QueryList&gt;</Subscription>
    </EventTrigger>
    <LogonTrigger><Enabled>true</Enabled><UserId>$($esc::Escape($moi))</UserId><Delay>PT15S</Delay></LogonTrigger>
  </Triggers>
  <Principals><Principal id="Author"><UserId>$($esc::Escape($moi))</UserId><LogonType>InteractiveToken</LogonType><RunLevel>LeastPrivilege</RunLevel></Principal></Principals>
  <Settings>
    <MultipleInstancesPolicy>IgnoreNew</MultipleInstancesPolicy>
    <DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries>
    <StopIfGoingOnBatteries>false</StopIfGoingOnBatteries>
    <ExecutionTimeLimit>PT5M</ExecutionTimeLimit>
    <Enabled>true</Enabled>
  </Settings>
  <Actions Context="Author">
    <Exec><Command>conhost.exe</Command><Arguments>--headless powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$($esc::Escape($script))"</Arguments></Exec>
  </Actions>
</Task>
"@
Register-ScheduledTask -TaskName $tache -Xml $xml -Force | Out-Null

Write-Host ''
Write-Host "C'est installé. Branche le sampleur en USB : sa page s'ouvre dans le navigateur."
Write-Host 'Installed. Plug the sampler in over USB: its page opens in the browser.'
Write-Host "Pour retirer / To remove: Uninstall.cmd"
