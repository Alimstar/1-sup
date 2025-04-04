
/**
 * Documentation technique et de maintenance pour NetVision
 */

export const getTechnicalDocumentation = () => {
  return {
    title: "Documentation Technique et de Maintenance - NetVision",
    sections: [
      {
        title: "Architecture Technique",
        content: `
## Architecture Technique

### Technologies Principales
- **Frontend**: React 18 avec TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Composants UI**: shadcn/ui (basé sur Radix UI)
- **Requêtes API**: TanStack Query (React Query)
- **Routage**: React Router DOM
- **Graphiques**: Recharts
- **Icônes**: Lucide React
- **Notifications**: Sonner (toasts)

### Structure de l'Application
L'application suit une architecture modulaire avec séparation des responsabilités :

1. **Pages** : Composants de niveau supérieur correspondant aux routes
2. **Composants** : Éléments d'interface réutilisables
3. **Hooks** : Logique métier réutilisable
4. **Utils** : Fonctions utilitaires
5. **DB** : Couche d'accès aux données simulée avec localStorage

### Stockage de Données
L'application utilise localStorage pour simuler une base de données. Le schéma principal comprend :
- Machines (serveurs, équipements réseau)
- Utilisateurs (administrateurs, utilisateurs standard)

### Authentification
Système d'authentification basé sur localStorage avec différents rôles utilisateur :
- Administrateur : Accès complet au système
- Utilisateur : Accès limité aux fonctionnalités de base
- Superviseur : Accès aux fonctionnalités de surveillance
`
      },
      {
        title: "Guide de Maintenance",
        content: `
## Guide de Maintenance

### Environnement de Développement
1. **Installation des dépendances** :
\`\`\`bash
npm install
\`\`\`

2. **Lancement du serveur de développement** :
\`\`\`bash
npm run dev
\`\`\`

3. **Construction pour la production** :
\`\`\`bash
npm run build
\`\`\`

### Organisation du Code

#### Structure des Fichiers Principaux
- **/src/pages/** : Composants de page
- **/src/components/** : Composants d'interface réutilisables
- **/src/hooks/** : Custom hooks React
- **/src/utils/** : Fonctions utilitaires
- **/src/db/** : Logique d'accès aux données
- **/src/lib/** : Bibliothèques et outils partagés

#### Composants Importants
- **Layout.tsx** : Conteneur principal avec sidebar et header
- **PrivateRoute.tsx** : Composant HOC pour la protection des routes
- **NetworkStatus.tsx** : Affichage de l'état du réseau
- **DeviceList.tsx** : Liste des équipements réseau
- **PredictionModule.tsx** : Prédictions de défaillances

### Procédures de Maintenance

#### Ajouter un Nouveau Type d'Équipement
1. Mettre à jour le type \`Machine\` dans \`src/db/types.ts\`
2. Ajouter la gestion dans les formulaires et les composants d'affichage

#### Modifier les Règles d'Authentification
1. Mettre à jour les conditions dans \`src/components/PrivateRoute.tsx\`
2. Mettre à jour la logique d'authentification dans \`src/hooks/useAuth.tsx\`

#### Ajouter une Nouvelle Page
1. Créer le composant de page dans \`src/pages/\`
2. Ajouter la route dans \`src/App.tsx\`
3. Mettre à jour les liens de navigation

### Dépannage

#### Problèmes Courants et Solutions
- **Erreurs d'authentification** : Vérifier localStorage, essayer de réinitialiser avec \`LocalStorageDB.getInstance().resetDatabase()\`
- **Problèmes de rendu** : Vérifier les console.logs, utiliser React DevTools pour inspecter l'état des composants
- **Problèmes de performance** : Utiliser la memoization (useMemo, useCallback) pour les calculs intensifs
`
      },
      {
        title: "Déploiement",
        content: `
## Déploiement

### Options de Déploiement
- **Serveur Web Standard** : Utiliser les scripts \`deploy.sh\` ou \`deploy.bat\`
- **Docker** : Utiliser le Dockerfile fourni
- **Electron** : Compiler en application desktop avec \`build-exe.js\` ou \`build-exe.bat\`

### Déploiement avec Docker
1. Construction de l'image :
\`\`\`bash
docker build -t fault-forecaster .
\`\`\`

2. Exécution du conteneur :
\`\`\`bash
docker run -p 80:80 fault-forecaster
\`\`\`

### Déploiement sur Serveur Web
1. Construire l'application :
\`\`\`bash
npm run build
\`\`\`

2. Utiliser le script de déploiement :
\`\`\`bash
./deploy.sh
\`\`\`
ou sur Windows :
\`\`\`bash
deploy.bat
\`\`\`

3. Copier les fichiers sur le serveur web

### Création d'Exécutable Desktop
1. Exécuter le script de construction :
\`\`\`bash
node build-exe.js
\`\`\`
ou sur Windows :
\`\`\`bash
build-exe.bat
\`\`\`

2. Les fichiers exécutables se trouvent dans le dossier \`release\`
`
      },
      {
        title: "Sécurité",
        content: `
## Sécurité

### Bonnes Pratiques de Sécurité
- Les mots de passe devraient être hashés en production (actuellement stockés en clair dans localStorage)
- Implémenter une validation côté client et serveur pour toutes les entrées utilisateur
- Utiliser HTTPS pour les communications en production
- Restreindre l'accès aux routes en fonction des rôles utilisateur

### Audit de Sécurité
Pour une application en production, il est recommandé de:
- Effectuer un audit de sécurité régulier
- Utiliser des outils d'analyse statique de code
- Implémenter un système de journalisation pour surveiller les activités
`
      },
      {
        title: "Évolutions Futures",
        content: `
## Évolutions Futures

### Améliorations Potentielles
- Implémentation d'une authentification via JWT avec backend
- Migration vers une base de données réelle (SQL/NoSQL)
- Ajout d'une API REST pour les données
- Implémentation de tests automatisés (Jest, React Testing Library)
- Intégration avec des outils de surveillance réseau réels
- Ajout de fonctionnalités d'IA pour prédictions plus précises
- Mise en place d'un système de notifications en temps réel
`
      }
    ]
  };
};
