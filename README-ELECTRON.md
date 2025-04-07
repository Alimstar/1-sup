
# Instructions pour construire l'application Electron

Ce projet peut être transformé en application de bureau avec Electron. Voici comment procéder :

## Prérequis
- Node.js installé (v14 ou supérieur)
- npm installé

## Instructions pour Windows PowerShell

Dans PowerShell, vous devez préfixer les commandes de script avec `.\` :

```powershell
# Pour mettre à jour les scripts dans package.json
.\update-scripts.bat
# OU
node update-package-scripts.js

# Pour construire l'application complète
.\build-exe.bat
# OU
node build-exe.js
```

## Instructions pour CMD

Dans l'invite de commandes Windows (CMD), vous pouvez exécuter :

```cmd
update-scripts.bat
build-exe.bat
```

## Important

1. Assurez-vous que tous les scripts sont dans le même dossier que votre `package.json`.
2. Ce projet utilise les modules ES (ESM). Tous les scripts JS utilisent la syntaxe d'importation/exportation ES.
3. Vérifiez que toutes les dépendances Electron sont installées.

## Dépannage

- Si vous rencontrez des erreurs, vérifiez que Node.js est bien à jour (v14+).
- Installez manuellement les dépendances avec `npm install electron electron-builder concurrently cross-env wait-on --save-dev`
- Si l'erreur "require is not defined" apparaît, assurez-vous d'utiliser les imports ES (import/export) dans les fichiers .js
- Pour résoudre l'erreur "The AI edits didn't result in any changes to the codebase", essayez de redémarrer l'application ou relancez les commandes manuellement.

## Fichiers générés

Les fichiers exécutables seront créés dans le dossier `release` :
- `Fault Forecaster Setup.exe` - Installateur Windows
- `Fault Forecaster.exe` - Application portable
