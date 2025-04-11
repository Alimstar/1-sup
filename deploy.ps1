
# Script PowerShell pour déployer l'application

Write-Host "🔨 Construction de l'application..." -ForegroundColor Cyan

# Vérifier si Node.js est installé
try {
    node --version | Out-Null
} catch {
    Write-Host "❌ Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Installer les dépendances si node_modules n'existe pas
if (-not (Test-Path -Path ".\node_modules")) {
    Write-Host "📦 Installation des dépendances..." -ForegroundColor Cyan
    npm install
}

# Mettre à jour la base de données Browserslist pour éviter l'avertissement
Write-Host "🔄 Mise à jour de la base de données Browserslist..." -ForegroundColor Cyan
npx update-browserslist-db@latest

# Construire l'application
Write-Host "🏗️ Construction de l'application..." -ForegroundColor Cyan
npm run build

# Vérifier si la construction a réussi
if (-not (Test-Path -Path ".\dist")) {
    Write-Host "❌ La construction a échoué. Vérifiez les erreurs ci-dessus." -ForegroundColor Red
    exit 1
}

# Créer une archive de déploiement
Write-Host "📦 Création de l'archive de déploiement..." -ForegroundColor Cyan
if (Test-Path -Path ".\deploy-package.zip") {
    Remove-Item -Path ".\deploy-package.zip" -Force
}
Compress-Archive -Path ".\dist\*" -DestinationPath ".\deploy-package.zip"

Write-Host "✅ Déploiement prêt!" -ForegroundColor Green
Write-Host "L'archive deploy-package.zip contient l'application compilée." -ForegroundColor Cyan
Write-Host "" 
Write-Host "Pour servir les fichiers localement:" -ForegroundColor Yellow
Write-Host "npx serve -s dist" -ForegroundColor Yellow
Write-Host ""
Write-Host "Pour déployer avec Docker:" -ForegroundColor Yellow
Write-Host "docker build -t fault-forecaster ." -ForegroundColor Yellow
Write-Host "docker run -p 8080:80 fault-forecaster" -ForegroundColor Yellow
