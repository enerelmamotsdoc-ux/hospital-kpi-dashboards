$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$dashboard = Join-Path $root "Dashboard.html"
$pythonExe = "C:\Users\DELL\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"
$port = 9876
$url = "http://127.0.0.1:$port/Dashboard.html"

if (-not (Test-Path -LiteralPath $dashboard)) {
  throw "Dashboard.html file oldsongui: $dashboard"
}

if (-not (Test-Path -LiteralPath $pythonExe)) {
  Start-Process -FilePath $dashboard
  return
}

$serverIsRunning = $false
try {
  $connection = Get-NetTCPConnection -LocalAddress 127.0.0.1 -LocalPort $port -State Listen -ErrorAction SilentlyContinue
  $serverIsRunning = $null -ne $connection
} catch {
  $serverIsRunning = $false
}

if (-not $serverIsRunning) {
  $arguments = @("-m", "http.server", "$port", "--bind", "127.0.0.1", "--directory", $root)
  Start-Process -FilePath $pythonExe -ArgumentList $arguments -WorkingDirectory $root -WindowStyle Minimized
  Start-Sleep -Seconds 2
}

Start-Process $url
