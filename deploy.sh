
#!/bin/bash

# Script de déploiement pour l'application

# Construire l'application
echo "🔨 Construction de l'application..."
npm run build

# Vérifier si la construction a réussi
if [ $? -ne 0 ]; then
  echo "❌ Échec de la construction"
  exit 1
fi

echo "✅ Construction réussie"

# Créer une archive de déploiement
echo "📦 Création de l'archive de déploiement..."
tar -czf deploy-package.tar.gz dist

echo "🚀 Déploiement prêt!"
echo "L'archive deploy-package.tar.gz contient l'application compilée."
echo ""
echo "Pour déployer sur un serveur, exécutez:"
echo "scp deploy-package.tar.gz utilisateur@serveur:/chemin/destination/"
echo "ssh utilisateur@serveur 'cd /chemin/destination && tar -xzf deploy-package.tar.gz'"

# Instructions pour Docker (si Dockerfile est utilisé)
echo ""
echo "Pour déployer avec Docker:"
echo "docker build -t fault-forecaster ."
echo "docker run -p 8080:80 fault-forecaster"

exit 0
