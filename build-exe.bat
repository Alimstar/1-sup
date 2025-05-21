
@echo off
echo 🔨 Construction de l'application Electron...

echo 1. Mise à jour des scripts package.json...
node update-package-scripts.js

if %ERRORLEVEL% NEQ 0 (
  echo ❌ Échec de la mise à jour des scripts
  exit /b 1
)

echo 2. Installation des dépendances...
call npm install

if %ERRORLEVEL% NEQ 0 (
  echo ❌ Échec de l'installation des dépendances
  exit /b 1
)

echo 3. Construction de l'application React...
call npm run build

if %ERRORLEVEL% NEQ 0 (
  echo ❌ Échec de la construction React
  exit /b 1
)

echo 4. Création du package Electron...
call npm run electron:package

if %ERRORLEVEL% NEQ 0 (
  echo ❌ Échec de la création du package Electron
  exit /b 1
)

echo ✅ Construction réussie
echo 📦 Les fichiers exécutables se trouvent dans le dossier "release"
echo.
echo Vous pouvez utiliser:
echo - Fault Forecaster Setup.exe (installateur)
echo - Fault Forecaster.exe (version portable)

exit /b 0
