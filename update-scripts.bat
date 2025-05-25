
@echo off
echo Mise à jour des scripts package.json...
node update-package-scripts.js

if %ERRORLEVEL% NEQ 0 (
  echo ❌ Échec de la mise à jour des scripts
  pause
  exit /b 1
)

echo ✅ Terminé! Les scripts Electron ont été ajoutés à package.json.
echo.
echo Vous pouvez maintenant exécuter:
echo - npm run electron:dev     (pour le développement)
echo - npm run electron:build   (pour construire l'application)
echo - npm run electron:package (pour créer le package d'installation)

pause
exit /b 0
