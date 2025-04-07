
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

## Remarque importante

Si vous rencontrez des erreurs liées à `require is not defined in ES module scope`, c'est parce que le projet est configuré pour utiliser les modules ES. Les scripts ont été adaptés pour fonctionner avec cette configuration.

## Fichiers générés

Les fichiers exécutables seront créés dans le dossier `release` :
- `Fault Forecaster Setup.exe` - Installateur Windows
- `Fault Forecaster.exe` - Application portable
