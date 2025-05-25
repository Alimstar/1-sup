
@echo off
echo Exécution des étapes de résolution de problèmes pour Electron...

echo 1. Vérification de Node.js et npm...
where node
if %ERRORLEVEL% NEQ 0 (
  echo ❌ Node.js n'est pas installé ou n'est pas dans le PATH
  echo Veuillez installer Node.js depuis https://nodejs.org/
  pause
  exit /b 1
)

echo ✅ Node.js trouvé

node -v
npm -v

echo 2. Vérification du type de module dans package.json...
node -e "const fs = require('fs'); const pkg = JSON.parse(fs.readFileSync('./package.json')); console.log(`Type de module: ${pkg.type || 'non défini'}`); if (pkg.type !== 'module') { console.log('⚠️ Le package.json devrait avoir \"type\": \"module\"'); }"

echo 3. Installation des dépendances Electron...
npm install electron electron-builder concurrently cross-env wait-on --save-dev

if %ERRORLEVEL% NEQ 0 (
  echo ❌ Échec de l'installation des dépendances
  pause
  exit /b 1
)

echo ✅ Dépendances installées

echo 4. Mise à jour des scripts package.json...
node update-package-scripts.js

if %ERRORLEVEL% NEQ 0 (
  echo ❌ Échec de la mise à jour des scripts
  pause
  exit /b 1
)

echo ✅ Configuration terminée

echo.
echo Résolution de problèmes terminée. Vous pouvez maintenant essayer:
echo - .\build-exe.bat (pour construire l'application complète)
echo - ou: node build-exe.js (alternative)

pause
exit /b 0
