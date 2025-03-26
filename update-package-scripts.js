
const fs = require('fs');
const path = require('path');

const packageJsonPath = path.join(__dirname, 'package.json');
const packageJson = require(packageJsonPath);

// Ajouter les scripts pour Electron
packageJson.scripts = {
  ...packageJson.scripts,
  "electron:dev": "concurrently \"cross-env ELECTRON_RUN=true npm run dev\" \"wait-on http://localhost:8080 && electron electron/main.js\"",
  "electron:build": "npm run build && electron-builder",
  "electron:package": "cross-env ELECTRON_RUN=true electron-builder build --win -c electron-builder.json"
};

// Sauvegarder les modifications
fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
console.log('Package.json mis à jour avec les scripts Electron!');
