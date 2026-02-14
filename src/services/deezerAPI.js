/**
 * Service d'intégration avec l'API Deezer
 * Documentation: https://developers.deezer.com/api
 * 
 * Note: L'API Deezer publique ne nécessite pas de clé API pour les requêtes de lecture.
 * Les CORS sont gérés via un proxy en développement si nécessaire.
 */

const BASE_URL = 'https://api.deezer.com';

/**
 * Effectue une requête fetch avec gestion des erreurs
 * @param {string} url - URL complète de la requête
 * @returns {Promise<Object>} Données JSON ou erreur
 */
async function fetchAPI(url) {
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message || 'Erreur API Deezer');
    }
    
    return data;
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Erreur réseau. Vérifiez votre connexion internet.');
    }
    throw error;
  }
}

/**
 * Recherche générale (artistes, albums, titres)
 * @param {string} query - Terme de recherche
 * @param {number} index - Index de pagination (0 par défaut)
 * @param {number} limit - Nombre de résultats (25 max)
 */
export async function search(query, index = 0, limit = 25) {
  const encodedQuery = encodeURIComponent(query);
  const url = `${BASE_URL}/search?q=${encodedQuery}&index=${index}&limit=${limit}`;
  return fetchAPI(url);
}

/**
 * Recherche d'artistes
 */
export async function searchArtists(query, index = 0, limit = 25) {
  const encodedQuery = encodeURIComponent(query);
  const url = `${BASE_URL}/search/artist?q=${encodedQuery}&index=${index}&limit=${limit}`;
  return fetchAPI(url);
}

/**
 * Recherche d'albums
 */
export async function searchAlbums(query, index = 0, limit = 25) {
  const encodedQuery = encodeURIComponent(query);
  const url = `${BASE_URL}/search/album?q=${encodedQuery}&index=${index}&limit=${limit}`;
  return fetchAPI(url);
}

/**
 * Recherche de titres
 */
export async function searchTracks(query, index = 0, limit = 25) {
  const encodedQuery = encodeURIComponent(query);
  const url = `${BASE_URL}/search/track?q=${encodedQuery}&index=${index}&limit=${limit}`;
  return fetchAPI(url);
}

/**
 * Recherche de playlists
 */
export async function searchPlaylists(query, index = 0, limit = 25) {
  const encodedQuery = encodeURIComponent(query);
  const url = `${BASE_URL}/search/playlist?q=${encodedQuery}&index=${index}&limit=${limit}`;
  return fetchAPI(url);
}

/**
 * Récupère les détails d'un album
 */
export async function getAlbum(albumId) {
  const url = `${BASE_URL}/album/${albumId}`;
  return fetchAPI(url);
}

/**
 * Récupère les pistes d'un album
 */
export async function getAlbumTracks(albumId) {
  const url = `${BASE_URL}/album/${albumId}/tracks`;
  return fetchAPI(url);
}

/**
 * Récupère les détails d'un artiste
 */
export async function getArtist(artistId) {
  const url = `${BASE_URL}/artist/${artistId}`;
  return fetchAPI(url);
}

/**
 * Récupère les albums d'un artiste
 */
export async function getArtistAlbums(artistId, index = 0, limit = 25) {
  const url = `${BASE_URL}/artist/${artistId}/albums?index=${index}&limit=${limit}`;
  return fetchAPI(url);
}

/**
 * Récupère les charts (tendances)
 */
export async function getCharts() {
  const url = `${BASE_URL}/chart/0`;
  return fetchAPI(url);
}

/**
 * Récupère les playlists éditoriales
 */
export async function getEditorialCharts(index = 0, limit = 10) {
  const url = `${BASE_URL}/editorial/0/charts?index=${index}&limit=${limit}`;
  return fetchAPI(url);
}

/**
 * Récupère une playlist par ID
 */
export async function getPlaylist(playlistId) {
  const url = `${BASE_URL}/playlist/${playlistId}`;
  return fetchAPI(url);
}
