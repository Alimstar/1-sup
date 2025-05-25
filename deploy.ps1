
# Script PowerShell pour déployer l'application

Write-Host "🔨 Construction de l'application..." -ForegroundColor Cyan

# Vérifier si Node.js est installé
try {
    node --version | Out-Null
    Write-Host "✅ Node.js est installé" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Installer les dépendances si node_modules n'existe pas
if (-not (Test-Path -Path ".\node_modules")) {
    Write-Host "📦 Installation des dépendances..." -ForegroundColor Cyan
    npm install
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ L'installation des dépendances a échoué" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Dépendances installées avec succès" -ForegroundColor Green
}

# Mettre à jour la base de données Browserslist pour éviter l'avertissement
Write-Host "🔄 Mise à jour de la base de données Browserslist..." -ForegroundColor Cyan
try {
    npx update-browserslist-db@latest
    Write-Host "✅ Base de données Browserslist mise à jour" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Impossible de mettre à jour Browserslist, mais on continue..." -ForegroundColor Yellow
}

# Construire l'application
Write-Host "🏗️ Construction de l'application..." -ForegroundColor Cyan
npm run build

# Vérifier si la construction a réussi
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ La construction a échoué. Vérifiez les erreurs ci-dessus." -ForegroundColor Red
    exit 1
}

if (-not (Test-Path -Path ".\dist")) {
    Write-Host "❌ Le dossier dist n'a pas été créé. La construction a probablement échoué." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Construction réussie" -ForegroundColor Green

# Créer une archive de déploiement
Write-Host "📦 Création de l'archive de déploiement..." -ForegroundColor Cyan
if (Test-Path -Path ".\deploy-package.zip") {
    Remove-Item -Path ".\deploy-package.zip" -Force
    Write-Host "  🗑️ Ancienne archive supprimée" -ForegroundColor Gray
}

try {
    Compress-Archive -Path ".\dist\*" -DestinationPath ".\deploy-package.zip"
    Write-Host "✅ Archive créée avec succès: deploy-package.zip" -ForegroundColor Green
} catch {
    Write-Host "❌ Création de l'archive échouée: $_" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✅ Déploiement prêt!" -ForegroundColor Green
Write-Host "L'archive deploy-package.zip contient l'application compilée." -ForegroundColor Cyan
Write-Host "" 
Write-Host "Pour servir les fichiers localement:" -ForegroundColor Yellow
Write-Host "npx serve -s dist" -ForegroundColor Yellow
Write-Host ""
Write-Host "Pour déployer avec Docker:" -ForegroundColor Yellow
Write-Host "docker build -t fault-forecaster ." -ForegroundColor Yellow
Write-Host "docker run -p 8080:80 fault-forecaster" -ForegroundColor Yellow
