
/**
 * Manuel général pour les utilisateurs de NetVision
 */

export const getUserManual = () => {
  return {
    title: "Manuel Utilisateur - NetVision",
    sections: [
      {
        title: "Introduction",
        content: `
# NetVision - Manuel Utilisateur

## Introduction
NetVision est une application de surveillance et de gestion des équipements réseau. Elle permet de :
- Surveiller l'état du réseau en temps réel
- Visualiser les performances des équipements
- Gérer les utilisateurs et les machines
- Prédire les défaillances potentielles

Ce manuel vous guidera à travers les différentes fonctionnalités de l'application.
`
      },
      {
        title: "Connexion",
        content: `
## Connexion

### Accéder à l'Application
1. Ouvrez l'application dans votre navigateur
2. Vous serez dirigé vers la page de connexion

### Types de Comptes
NetVision propose deux types de comptes principaux :
- **Compte Administrateur**: Accès complet à toutes les fonctionnalités
- **Compte Utilisateur**: Accès limité aux fonctionnalités de surveillance

### Informations de Connexion
Pour vous connecter, utilisez :
- **Email**: Votre adresse email professionnelle
- **Mot de passe**: Votre mot de passe personnel

#### Identifiants de Démonstration
- **Administrateur**:
  - Email: admin@netvision.fr
  - Mot de passe: Admin123
- **Utilisateur**:
  - Email: jean.dupont@netvision.fr
  - Mot de passe: User123
`
      },
      {
        title: "Tableau de Bord",
        content: `
## Tableau de Bord

Le tableau de bord est l'écran principal de NetVision. Il vous donne une vue d'ensemble de l'état du réseau.

### Composants du Tableau de Bord

#### État du Réseau
- Affiche l'état global du réseau
- Indique le nombre de machines en ligne, hors ligne et en alerte
- Fournit un résumé des problèmes détectés

#### Métriques Réseau
- Affiche les principales métriques de performance
- Montre l'utilisation des ressources
- Indique les tendances

#### Graphique de Performance
- Visualise les performances du réseau au fil du temps
- Permet d'identifier les tendances et les anomalies
- Offre différentes périodes de visualisation (jour, semaine, mois)

#### Liste des Équipements
- Affiche tous les équipements réseau
- Indique leur état et leur type
- Permet d'accéder rapidement aux détails

#### Module de Prédiction
- Prévoit les défaillances potentielles
- Suggère des actions préventives
- Utilise l'historique des performances pour améliorer les prédictions

### Navigation
- Utilisez les boutons en haut à droite pour accéder aux pages "Statistiques" et "Gestion"
- Cliquez sur les éléments du tableau de bord pour obtenir plus de détails
`
      },
      {
        title: "Gestion",
        content: `
## Gestion

La page de gestion est accessible uniquement aux administrateurs. Elle permet de gérer les utilisateurs et les machines.

### Gestion des Utilisateurs

#### Voir les Utilisateurs
- La liste affiche tous les utilisateurs enregistrés
- Vous pouvez voir leur nom, email, rôle et statut

#### Ajouter un Utilisateur
1. Cliquez sur "Ajouter un Utilisateur"
2. Remplissez le formulaire avec les informations requises
3. Sélectionnez le rôle approprié
4. Cliquez sur "Ajouter"

#### Modifier un Utilisateur
1. Trouvez l'utilisateur dans la liste
2. Cliquez sur l'icône de modification
3. Mettez à jour les informations
4. Enregistrez les modifications

#### Supprimer un Utilisateur
1. Trouvez l'utilisateur dans la liste
2. Cliquez sur l'icône de suppression
3. Confirmez la suppression

### Gestion des Machines

#### Voir les Machines
- La liste affiche toutes les machines enregistrées
- Vous pouvez voir leur nom, type, IP et état

#### Ajouter une Machine
1. Cliquez sur "Ajouter une Machine"
2. Remplissez le formulaire avec les informations requises
3. Sélectionnez le type approprié
4. Cliquez sur "Ajouter"

#### Modifier une Machine
1. Trouvez la machine dans la liste
2. Cliquez sur l'icône de modification
3. Mettez à jour les informations
4. Enregistrez les modifications

#### Supprimer une Machine
1. Trouvez la machine dans la liste
2. Cliquez sur l'icône de suppression
3. Confirmez la suppression
`
      },
      {
        title: "Statistiques",
        content: `
## Statistiques

La page de statistiques offre des analyses détaillées sur les performances du réseau.

### Types de Statistiques

#### Performance du Réseau
- Graphiques d'utilisation de la bande passante
- Temps de réponse moyen
- Taux d'erreurs

#### État des Équipements
- Distribution par type
- État (en ligne, hors ligne, alerte)
- Âge moyen des équipements

#### Analyse des Tendances
- Évolution des performances sur différentes périodes
- Prévisions basées sur l'historique
- Identification des périodes de pointe

### Filtrage des Données
- Filtrez par période (jour, semaine, mois, année)
- Filtrez par type d'équipement
- Filtrez par emplacement

### Export des Données
- Exportez les graphiques au format PNG
- Exportez les données au format CSV
- Générez des rapports PDF
`
      },
      {
        title: "Profil Utilisateur",
        content: `
## Profil Utilisateur

La page de profil vous permet de gérer vos informations personnelles.

### Informations du Profil
- Nom complet
- Email
- Rôle
- Département

### Modifier le Profil
1. Cliquez sur les champs que vous souhaitez modifier
2. Entrez les nouvelles informations
3. Cliquez sur "Enregistrer les modifications"

### Changer le Mot de Passe
1. Cliquez sur "Changer le mot de passe"
2. Entrez votre mot de passe actuel
3. Entrez votre nouveau mot de passe
4. Confirmez votre nouveau mot de passe
5. Cliquez sur "Mettre à jour le mot de passe"
`
      },
      {
        title: "Résolution de Problèmes",
        content: `
## Résolution de Problèmes

### Problèmes de Connexion
- **Problème**: Impossible de se connecter
  - **Solution**: Vérifiez que votre email et mot de passe sont corrects
  - **Solution**: Assurez-vous que votre compte est actif

- **Problème**: Message "Compte désactivé"
  - **Solution**: Contactez un administrateur pour réactiver votre compte

### Problèmes d'Affichage
- **Problème**: Les graphiques ne s'affichent pas
  - **Solution**: Actualisez la page
  - **Solution**: Assurez-vous que JavaScript est activé dans votre navigateur

- **Problème**: Interface non responsive
  - **Solution**: Utilisez un navigateur moderne et à jour
  - **Solution**: Vérifiez la résolution de votre écran (min. recommandée: 1280x720)

### Autres Problèmes
- **Problème**: Données manquantes ou incorrectes
  - **Solution**: Vérifiez la connectivité des équipements concernés
  - **Solution**: Contactez l'administrateur système

- **Problème**: Fonctionnalité inaccessible
  - **Solution**: Vérifiez que votre rôle vous donne accès à cette fonctionnalité
  - **Solution**: Déconnectez-vous et reconnectez-vous
`
      }
    ]
  };
};
