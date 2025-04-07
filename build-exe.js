
import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import { fileURLToPath } from 'url';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🔨 Construction de l\'application Electron...');

async function build() {
  try {
    console.log('1. Mise à jour des scripts package.json...');
    await execAsync('node update-package-scripts.js', { stdio: 'inherit' });

    console.log('2. Installation des dépendances...');
    await execAsync('npm install electron electron-builder concurrently cross-env wait-on --save-dev', { stdio: 'inherit' });

    console.log('3. Construction de l\'application React...');
    await execAsync('npm run build', { stdio: 'inherit' });

    console.log('4. Création du package Electron...');
    await execAsync('npm run electron:package', { stdio: 'inherit' });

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
}

build();
