# 🎵 MusicApp - Application de musique avec l'API Deezer

Application web moderne et responsive pour la découverte et l'écoute de musique, construite avec React et l'API Deezer.

![MusicApp](https://img.shields.io/badge/React-18-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8) ![Deezer API](https://img.shields.io/badge/API-Deezer-ff4500)

## ✨ Fonctionnalités principales

- **Recherche musicale** : Barre de recherche avec debouncing pour trouver artistes, albums et titres
- **Affichage des résultats** : Cartes visuelles avec artwork, titre et artiste
- **Lecteur audio** : Player intégré avec play/pause, barre de progression, contrôle du volume
- **Playlists** : Affichage des playlists populaires et tendances
- **Détails des albums** : Page dédiée avec liste complète des pistes
- **Navigation fluide** : Transitions entre les différentes sections

## 🎁 Fonctionnalités bonus

- **Favoris** : Gestion des titres favoris (persistés en localStorage)
- **Historique d'écoute** : Suivi des titres récemment écoutés
- **Mode sombre/clair** : Bascule entre thèmes avec persistance
- **Filtres de recherche** : Filtrage par titres, albums ou artistes

## 🛠️ Technologies utilisées

| Technologie | Usage |
|-------------|-------|
| React 18 | Framework UI |
| Vite | Build tool |
| React Router v6 | Navigation |
| Tailwind CSS | Styling |
| Deezer API | Données musicales |

## 📦 Installation

### Prérequis

- Node.js 18+
- npm ou yarn

### Étapes

```bash
# Cloner le projet
cd music-app

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:5173`.

### Build pour la production

```bash
npm run build
npm run preview  # Prévisualiser le build
```

## 🔧 Configuration

L'API Deezer publique ne nécessite **aucune clé API** pour les requêtes de lecture. L'application fonctionne directement après l'installation.

Pour une configuration personnalisée, créez un fichier `.env` à la racine :

```env
# Optionnel - l'API Deezer publique fonctionne sans clé
VITE_DEEZER_APP_ID=your_app_id
```

## 📖 Guide de l'API Deezer

### Endpoints utilisés

- `GET /search?q={query}` - Recherche générale
- `GET /search/track?q={query}` - Recherche de titres
- `GET /search/album?q={query}` - Recherche d'albums
- `GET /search/artist?q={query}` - Recherche d'artistes
- `GET /album/{id}` - Détails d'un album
- `GET /album/{id}/tracks` - Pistes d'un album
- `GET /artist/{id}` - Détails d'un artiste
- `GET /chart/0` - Charts et tendances
- `GET /playlist/{id}` - Détails d'une playlist

### Documentation officielle

- [Deezer Developers](https://developers.deezer.com/api)

## 📱 Captures d'écran

L'application propose :
- Une page d'accueil avec recherche et tendances
- Des cartes interactives pour albums, titres et artistes
- Un lecteur audio fixe en bas de l'écran
- Un design responsive (mobile, tablette, desktop)

## 🚀 Déploiement

### Netlify

1. Connectez votre dépôt GitHub
2. Build command : `npm run build`
3. Publish directory : `dist`

### Vercel

1. Importez le projet
2. Framework : Vite
3. Build command : `npm run build`

### GitHub Pages

```bash
npm run build
# Déployer le dossier dist/
```

## 🔮 Améliorations futures possibles

- [ ] Pagination des résultats de recherche
- [ ] Partage de titres
- [ ] Mode lecture aléatoire
- [ ] Authentification Deezer (lecture complète)
- [ ] PWA (Progressive Web App)

## 📄 Licence

Projet éducatif - Utilise l'API Deezer selon leurs [conditions d'utilisation](https://developers.deezer.com/terms).
