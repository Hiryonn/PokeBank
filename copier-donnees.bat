@echo off
rem Recopie la page de la Banque et les donnees de Pokemon Journey (dossier Pok-mon-Journey a cote de celui-ci).
cd /d "%~dp0"
node scripts\copier-donnees.js %*
pause
