
@echo off
echo 🔨 Construction de l'application...
call npm run build

if %ERRORLEVEL% NEQ 0 (
  echo ❌ Échec de la construction
  exit /b 1
)

echo ✅ Construction réussie

echo 📦 Création de l'archive de déploiement...
if exist deploy-package.zip del deploy-package.zip
powershell Compress-Archive -Path dist\* -DestinationPath deploy-package.zip

echo 🚀 Déploiement prêt!
echo L'archive deploy-package.zip contient l'application compilée.
echo.
echo Pour déployer sur un serveur, copiez le fichier deploy-package.zip sur votre serveur.
echo.
echo Pour déployer avec Docker:
echo docker build -t fault-forecaster .
echo docker run -p 8080:80 fault-forecaster

exit /b 0
