
# Étape de build
FROM node:18-alpine as build

WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm ci

# Installer Terser explicitement
RUN npm install terser

# Copier le reste du code source
COPY . .

# Construire l'application avec CI=true pour éviter les interruptions interactives
RUN CI=true npm run build || (echo "Build failed" && exit 1)

# Étape de production
FROM nginx:alpine

# Copier la configuration nginx personnalisée
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copier les fichiers de build depuis l'étape précédente
COPY --from=build /app/dist /usr/share/nginx/html

# Exposer le port 80
EXPOSE 80

# Commande pour démarrer nginx
CMD ["nginx", "-g", "daemon off;"]
