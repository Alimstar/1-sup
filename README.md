# Fault Forecaster

## Project info

**URL**: https://lovable.dev/projects/ded5849d-24aa-44a5-aa56-159e64992bfd

## Comment compiler et déployer

### Compilation locale

Pour compiler l'application pour la production:

```sh
# Installer les dépendances
npm install

# Compiler l'application
npm run build

# Prévisualiser la version de production localement
npm run preview
```

### Déploiement avec Docker

L'application peut être facilement déployée avec Docker:

```sh
# Construire l'image Docker
docker build -t fault-forecaster .

# Exécuter le conteneur
docker run -p 80:80 fault-forecaster
```

### Déploiement sur un serveur

Vous pouvez utiliser le script de déploiement fourni:

```sh
# Rendre le script exécutable
chmod +x deploy.sh

# Exécuter le script
./deploy.sh
```

Puis suivez les instructions affichées pour transférer les fichiers vers votre serveur.

### Options de déploiement cloud

L'application peut également être déployée sur:

- **Netlify**: Connectez votre dépôt GitHub et configurez les paramètres de build.
- **Vercel**: Importez votre projet depuis GitHub et laissez Vercel gérer le déploiement.
- **GitHub Pages**: Utilisez l'action GitHub pour déployer automatiquement après un push.

## Comment modifier ce code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/ded5849d-24aa-44a5-aa56-159e64992bfd) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with .

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/ded5849d-24aa-44a5-aa56-159e64992bfd) and click on Share -> Publish.

## I want to use a custom domain - is that possible?

We don't support custom domains (yet). If you want to deploy your project under your own domain then we recommend using Netlify. Visit our docs for more details: [Custom domains](https://docs.lovable.dev/tips-tricks/custom-domain/)
