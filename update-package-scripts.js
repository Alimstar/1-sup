
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get the absolute path of the package.json file
const packageJsonPath = path.join(__dirname, 'package.json');

// Read the package.json file
console.log(`Reading package.json from ${packageJsonPath}`);
try {
  const packageJsonContent = fs.readFileSync(packageJsonPath, 'utf8');
  const packageJson = JSON.parse(packageJsonContent);

  // Check if the electron scripts already exist
  if (packageJson.scripts && packageJson.scripts["electron:package"]) {
    console.log('Electron scripts already exist in package.json');
  } else {
    // Add or update the scripts for Electron
    console.log('Adding Electron scripts to package.json');
    packageJson.scripts = {
      ...packageJson.scripts,
      "electron:dev": "concurrently \"cross-env ELECTRON_RUN=true npm run dev\" \"wait-on http://localhost:8080 && electron electron/main.js\"",
      "electron:build": "npm run build && electron-builder",
      "electron:package": "cross-env ELECTRON_RUN=true electron-builder build --win -c electron-builder.json"
    };

    // Save the modifications
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
    console.log('Package.json updated with the Electron scripts!');
  }
} catch (error) {
  console.error(`Error updating package.json: ${error.message}`);
  process.exit(1);
}
