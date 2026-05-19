@echo off
set "ROOT=%~dp0"
"%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe" "%ROOT%refresh_once.py"
start "" "%ROOT%dashboard-single-file.html"
