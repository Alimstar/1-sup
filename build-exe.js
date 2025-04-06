
const { execSync } = require('child_process');
const path = require('path');

console.log('🔨 Construction de l\'application Electron...');

try {
  console.log('1. Mise à jour des scripts package.json...');
  execSync('node update-package-scripts.js', { stdio: 'inherit' });

  console.log('2. Installation des dépendances...');
  execSync('npm install', { stdio: 'inherit' });

  console.log('3. Construction de l\'application React...');
  execSync('npm run build', { stdio: 'inherit' });

  console.log('4. Création du package Electron...');
  execSync('npm run electron:package', { stdio: 'inherit' });

  console.log('✅ Construction réussie');
  console.log('📦 Les fichiers exécutables se trouvent dans le dossier "release"');
  console.log('');
  console.log('Vous pouvez utiliser:');
  console.log('- Fault Forecaster Setup.exe (installateur)');
  console.log('- Fault Forecaster.exe (version portable)');
} catch (error) {
  console.error('❌ Échec de la construction:', error.message);
  process.exit(1);
}
