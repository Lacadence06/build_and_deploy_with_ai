# Spécification technique - MusicApp

## 1. Architecture de l'application

```
music-app/
├── public/              # Assets statiques
├── src/
│   ├── components/      # Composants réutilisables
│   │   ├── SearchBar.jsx
│   │   ├── MusicCard.jsx
│   │   ├── Player.jsx
│   │   ├── Playlist.jsx
│   │   ├── AlbumDetails.jsx
│   │   ├── Layout.jsx
│   │   └── Header.jsx
│   ├── context/         # Context API React
│   │   ├── MusicContext.jsx   # État global (player, favoris, historique)
│   │   └── ThemeContext.jsx   # Mode sombre/clair
│   ├── pages/           # Pages / vues
│   │   ├── HomePage.jsx
│   │   ├── ArtistDetails.jsx
│   │   ├── PlaylistDetails.jsx
│   │   ├── FavoritesPage.jsx
│   │   └── HistoryPage.jsx
│   ├── services/        # Couche API
│   │   └── deezerAPI.js
│   ├── utils/           # Utilitaires
│   │   ├── debounce.js
│   │   └── formatTime.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── README.md
├── PROJECT_SPEC.md
└── package.json
```

## 2. Flux de données

### Context API - MusicContext

| État | Type | Description |
|------|------|-------------|
| currentTrack | Object \| null | Titre en cours de lecture |
| isPlaying | boolean | État play/pause |
| progress | number | Progression 0-100% |
| volume | number | Volume 0-1 |
| favorites | Array | Titres favoris (localStorage) |
| history | Array | Historique d'écoute (localStorage) |
| audioRef | Ref | Référence à l'élément `<audio>` |

### Flux de lecture

1. L'utilisateur clique sur un titre → `playTrack(track)` dans MusicContext
2. MusicContext met à jour `currentTrack`, `isPlaying`, ajoute à `history`
3. Le composant `Player` écoute `currentTrack` et `isPlaying`
4. L'élément `<audio>` est contrôlé via `audioRef`
5. Les événements `timeupdate`, `ended` mettent à jour `progress`

### Flux de recherche

1. Utilisateur saisit dans SearchBar → debounce 400ms
2. Appel API Deezer (searchTracks, searchAlbums, searchArtists)
3. Résultats remontés au HomePage via callback `onResults`
4. Affichage dans Playlist avec MusicCard

## 3. Endpoints API Deezer utilisés

| Méthode | Endpoint | Usage |
|---------|----------|-------|
| GET | `/search?q={query}` | Recherche générale |
| GET | `/search/track?q={query}` | Recherche titres |
| GET | `/search/album?q={query}` | Recherche albums |
| GET | `/search/artist?q={query}` | Recherche artistes |
| GET | `/search/playlist?q={query}` | Recherche playlists |
| GET | `/album/{id}` | Détails album |
| GET | `/album/{id}/tracks` | Pistes album |
| GET | `/artist/{id}` | Détails artiste |
| GET | `/artist/{id}/albums` | Albums artiste |
| GET | `/chart/0` | Charts (tendances) |
| GET | `/playlist/{id}` | Détails playlist |

**Base URL** : `https://api.deezer.com`

## 4. Gestion des erreurs

- **Erreur réseau** : Message utilisateur "Erreur réseau. Vérifiez votre connexion."
- **Erreur API** : Affichage du message d'erreur Deezer si présent
- **Aperçu non disponible** : Certains titres n'ont pas de `preview` ; bouton play désactivé
- **try/catch** sur toutes les requêtes fetch dans `deezerAPI.js`

## 5. Optimisations de performance

| Optimisation | Implémentation |
|--------------|----------------|
| Debouncing | Recherche avec délai 400ms (évite les appels excessifs) |
| Lazy loading images | Attribut `loading="lazy"` sur les img |
| Requêtes parallèles | `Promise.all` pour recherche multi-type |
| Persistance | localStorage pour favoris/historique (évite re-fetch) |

## 6. Accessibilité

- Attributs `aria-label` sur les boutons et contrôles
- Navigation clavier supportée sur la barre de progression
- Contraste suffisant (mode clair et sombre)

## 7. Responsive

- Breakpoints Tailwind : `sm`, `md`, `lg`, `xl`
- Grille adaptative : 2 cols mobile → 6 cols desktop
- Header avec navigation repliable sur petits écrans
