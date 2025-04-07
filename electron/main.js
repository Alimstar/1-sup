
// Conversion du code en CommonJS puisque ce fichier est utilisé dans un contexte Electron
// qui n'utilise pas ES modules par défaut
const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');
const isDev = process.env.NODE_ENV === 'development';

let mainWindow;

// Protection contre les instances multiples
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  dialog.showErrorBox('Erreur', 'Une instance de l\'application est déjà en cours d\'exécution.');
  app.quit();
} else {
  app.on('second-instance', (event, commandLine, workingDirectory) => {
    // Si quelqu'un essaie d'ouvrir une autre instance, nous devrions recentrer notre fenêtre
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
      
      dialog.showMessageBox(mainWindow, {
        type: 'warning',
        title: 'Application déjà ouverte',
        message: 'Une instance de l\'application est déjà en cours d\'exécution.',
        buttons: ['OK']
      });
    }
  });

  function createWindow() {
    mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      icon: path.join(__dirname, '../public/favicon.ico'),
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false,
        webSecurity: true, // Activer la sécurité web
        allowRunningInsecureContent: false // Empêcher le contenu non sécurisé
      }
    });

    // Désactiver la création de nouvelles fenêtres par la page web
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      // Si nécessaire, vous pouvez ouvrir des URL externes dans le navigateur par défaut
      require('electron').shell.openExternal(url);
      return { action: 'deny' }; // Bloquer la création de nouvelles fenêtres
    });

    // Empêcher le drag and drop de fichiers
    mainWindow.webContents.on('will-navigate', (event) => {
      if (!isDev) event.preventDefault();
    });

    // En fonction du mode (dev ou production)
    const startUrl = isDev 
      ? 'http://localhost:8080' 
      : `file://${path.join(__dirname, '../dist/index.html')}`;
    
    mainWindow.loadURL(startUrl);

    // Vérification de l'intégrité du contenu web
    mainWindow.webContents.on('did-finish-load', () => {
      // Injecter un script de vérification pour s'assurer que le contenu correct est chargé
      mainWindow.webContents.executeJavaScript(`
        if (!document.querySelector('#root')) {
          // Si l'élément racine manque, cela peut indiquer un problème
          require('electron').ipcRenderer.send('content-integrity-check-failed');
        }
      `);
    });

    // Ouvrir DevTools en mode développement
    if (isDev) {
      mainWindow.webContents.openDevTools();
    }

    mainWindow.on('closed', () => {
      mainWindow = null;
    });
  }

  app.on('ready', createWindow);

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });

  app.on('activate', () => {
    if (mainWindow === null) {
      createWindow();
    }
  });
}

// Définir une politique de sécurité du contenu
app.on('web-contents-created', (event, contents) => {
  contents.session.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:;"
        ]
      }
    });
  });
});
