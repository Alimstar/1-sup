
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get the absolute path of the package.json file
const packageJsonPath = path.join(__dirname, 'package.json');

// Read the package.json file
console.log(`Lecture de package.json depuis ${packageJsonPath}`);
try {
  const packageJsonContent = fs.readFileSync(packageJsonPath, 'utf8');
  const packageJson = JSON.parse(packageJsonContent);

  // Add type: "module" to package.json if not already present
  if (!packageJson.type || packageJson.type !== "module") {
    packageJson.type = "module";
    console.log('Ajout de "type": "module" à package.json');
  }

  // Check if the electron scripts already exist
  if (packageJson.scripts && packageJson.scripts["electron:package"]) {
    console.log('Les scripts Electron existent déjà dans package.json');
  } else {
    // Add or update the scripts for Electron
    console.log('Ajout des scripts Electron à package.json');
    packageJson.scripts = {
      ...packageJson.scripts,
      "electron:dev": "concurrently \"cross-env ELECTRON_RUN=true npm run dev\" \"wait-on http://localhost:8080 && electron electron/main.js\"",
      "electron:build": "npm run build && electron-builder",
      "electron:package": "cross-env ELECTRON_RUN=true electron-builder build --win -c electron-builder.json"
    };
  }

  // Save the modifications
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  console.log('Package.json a été mis à jour avec les scripts Electron !');
} catch (error) {
  console.error(`Erreur lors de la mise à jour de package.json: ${error.message}`);
  process.exit(1);
}
