
@echo off
echo ====================================================
echo Configuration initiale de l'application Electron
echo ====================================================

echo 1. Installation des dépendances Electron...
call npm install electron electron-builder concurrently cross-env wait-on --save-dev

if %ERRORLEVEL% NEQ 0 (
  echo ❌ Échec de l'installation des dépendances
  pause
  exit /b 1
)

echo 2. Mise à jour des scripts dans package.json...
node update-package-scripts.js

if %ERRORLEVEL% NEQ 0 (
  echo ❌ Échec de la mise à jour des scripts
  pause
  exit /b 1
)

echo ✅ Configuration terminée!
echo.
echo Vous pouvez maintenant:
echo 1. Lancer l'application en mode développement: npm run electron:dev
echo 2. Construire l'application: .\build-exe.bat
echo.
echo Si vous rencontrez des problèmes, exécutez: .\electron-troubleshoot.bat

pause
exit /b 0
