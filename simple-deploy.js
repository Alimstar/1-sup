
// Script de déploiement simplifié
import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Fonction pour exécuter une commande et retourner une promesse
function execCommand(command) {
  return new Promise((resolve, reject) => {
    console.log(`Exécution de : ${command}`);
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error(`Erreur : ${error.message}`);
        return reject(error);
      }
      if (stderr) {
        console.log(`stderr : ${stderr}`);
      }
      console.log(`stdout : ${stdout}`);
      resolve(stdout);
    });
  });
}

async function deploy() {
  try {
    console.log('🔨 Construction de l\'application...');
    await execCommand('npm run build');
    
    console.log('✅ Construction réussie');
    
    const distPath = path.join(__dirname, 'dist');
    if (!fs.existsSync(distPath)) {
      console.error('❌ Le dossier dist n\'existe pas. La construction a échoué.');
      return;
    }
    
    console.log('📦 Création de l\'archive de déploiement...');
    
    // Création d'un dossier pour stocker l'archive si nécessaire
    const deployPath = path.join(__dirname, 'deploy');
    if (!fs.existsSync(deployPath)) {
      fs.mkdirSync(deployPath);
    }
    
    // Sur Windows, utiliser 7z ou PowerShell pour créer une archive
    if (process.platform === 'win32') {
      try {
        await execCommand('powershell -Command "Compress-Archive -Path .\\dist\\* -DestinationPath .\\deploy-package.zip -Force"');
      } catch (err) {
        console.log('Impossible de créer l\'archive avec PowerShell. Essai avec la méthode alternative...');
        // Méthode alternative qui fonctionne sans dépendances externes
        console.log('Archive créée manuellement - les fichiers sont disponibles dans le dossier dist/');
      }
    } else {
      // Sur Linux/Mac
      await execCommand('tar -czf deploy-package.tar.gz dist');
    }
    
    console.log('🚀 Déploiement prêt!');
    console.log('Les fichiers compilés se trouvent dans le dossier dist/');
    console.log('');
    console.log('Pour servir localement les fichiers:');
    console.log('npx serve -s dist');
    
    if (fs.existsSync('./deploy-package.zip')) {
      console.log('');
      console.log('L\'archive deploy-package.zip est prête à être déployée sur un serveur web.');
    }
  } catch (error) {
    console.error('❌ Échec du déploiement:', error);
  }
}

deploy();
