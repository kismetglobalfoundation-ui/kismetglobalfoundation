@echo off
cd /d "%~dp0"
echo Starting Kismet Global Foundation local preview in Chrome...
node scripts\preview-server.mjs
pause
