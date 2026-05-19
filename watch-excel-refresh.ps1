$ErrorActionPreference = "Continue"

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Desktop = [Environment]::GetFolderPath("Desktop")
$Python = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"
$RefreshScript = Join-Path $Root "refresh_once.py"
$Log = Join-Path $Root "watcher-powershell.log"
$env:PYTHONIOENCODING = "utf-8"

function Write-WatcherLog {
  param([string]$Message)
  $stamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
  Add-Content -Path $Log -Value "[$stamp] $Message" -Encoding UTF8
}

function Get-SourceWorkbook {
  Get-ChildItem -Path $Desktop -Recurse -Filter "*.xlsx" -File -ErrorAction SilentlyContinue |
    Where-Object { -not $_.Name.StartsWith("~$") -and $_.Length -gt 50000 -and $_.Length -lt 60000 } |
    Sort-Object LastWriteTime -Descending |
    Select-Object -First 1
}

function Invoke-DashboardRefresh {
  Write-WatcherLog "Excel change detected. Refreshing dashboard."
  & $Python $RefreshScript *>> $Log
}

$Source = Get-SourceWorkbook
if (-not $Source) {
  Write-WatcherLog "Source workbook not found."
  exit 1
}

$SourceDir = $Source.DirectoryName
Write-WatcherLog "PowerShell Excel watcher started for $SourceDir"
Invoke-DashboardRefresh

$watcher = New-Object System.IO.FileSystemWatcher
$watcher.Path = $SourceDir
$watcher.Filter = "*.xlsx"
$watcher.IncludeSubdirectories = $false
$watcher.EnableRaisingEvents = $true

$script:lastRun = Get-Date "2000-01-01"
$action = {
  $name = $Event.SourceEventArgs.Name
  if ($name.StartsWith("~$")) { return }
  $now = Get-Date
  if (($now - $script:lastRun).TotalSeconds -lt 3) { return }
  $script:lastRun = $now
  Start-Sleep -Seconds 2
  Invoke-DashboardRefresh
}

Register-ObjectEvent -InputObject $watcher -EventName Changed -Action $action | Out-Null
Register-ObjectEvent -InputObject $watcher -EventName Created -Action $action | Out-Null
Register-ObjectEvent -InputObject $watcher -EventName Renamed -Action $action | Out-Null

while ($true) {
  Start-Sleep -Seconds 60
}
