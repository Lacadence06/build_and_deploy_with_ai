import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getArtist, getArtistAlbums } from '../services/deezerAPI';
import Playlist from '../components/Playlist';

/**
 * Page détaillée d'un artiste avec ses albums
 */
export default function ArtistDetails() {
  const { id } = useParams();
  const [artist, setArtist] = useState(null);
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [artistData, albumsData] = await Promise.all([
          getArtist(id),
          getArtistAlbums(id),
        ]);
        setArtist(artistData);
        setAlbums(albumsData.data || []);
      } catch (err) {
        setError(err.message || 'Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !artist) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
        <p className="text-red-500 text-center">{error || 'Artiste non trouvé'}</p>
        <Link to="/" className="text-accent hover:underline">
          Retour à l&apos;accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in pb-8">
      <div className="bg-gradient-to-b from-accent/20 to-transparent dark:from-accent/10 
        rounded-2xl p-6 md:p-8 mb-8">
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
          <img
            src={artist.picture_xl || artist.picture_medium}
            alt={artist.name}
            className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-2xl"
          />
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              {artist.name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {artist.nb_fan?.toLocaleString() || 0} fans
            </p>
          </div>
        </div>
      </div>

      <Playlist
        title="Albums"
        items={albums}
        type="album"
        emptyMessage="Aucun album disponible"
      />
    </div>
  );
}
