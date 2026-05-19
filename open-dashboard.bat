@echo off
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0Dashboard-START.ps1"
if errorlevel 1 (
  echo.
  echo Dashboard neeh ued aldaa garlaa.
  pause
)
