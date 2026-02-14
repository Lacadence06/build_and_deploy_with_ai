import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAlbum, getAlbumTracks } from '../services/deezerAPI';
import { useMusic } from '../context/MusicContext';
import { formatTime } from '../utils/formatTime';

/**
 * Page détaillée d'un album avec liste des pistes
 */
export default function AlbumDetails() {
  const { id } = useParams();
  const { playTrack } = useMusic();
  const [album, setAlbum] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [albumData, tracksData] = await Promise.all([
          getAlbum(id),
          getAlbumTracks(id),
        ]);
        setAlbum(albumData);
        setTracks(tracksData.data || []);
      } catch (err) {
        setError(err.message || 'Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handlePlayTrack = (track) => {
    if (track.preview) {
      playTrack({
        id: track.id,
        title: track.title,
        artist: track.artist?.name || album?.artist?.name,
        album: album?.title,
        cover: album?.cover_medium || track.album?.cover_medium,
        preview: track.preview,
        duration: track.duration,
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !album) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
        <p className="text-red-500 text-center">{error || 'Album non trouvé'}</p>
        <Link
          to="/"
          className="text-accent hover:underline"
        >
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in pb-32">
      {/* Header album */}
      <div className="bg-gradient-to-b from-accent/20 to-transparent dark:from-accent/10 
        rounded-2xl p-6 md:p-8 mb-8">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <img
            src={album.cover_xl || album.cover_medium}
            alt={album.title}
            className="w-full max-w-xs aspect-square object-cover rounded-xl shadow-2xl"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">ALBUM</p>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              {album.title}
            </h1>
            <Link
              to={`/artist/${album.artist?.id}`}
              className="text-lg text-gray-600 dark:text-gray-300 hover:text-accent 
                hover:underline font-medium"
            >
              {album.artist?.name}
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              {album.release_date?.split('-')[0]} • {tracks.length} titres
            </p>
          </div>
        </div>
      </div>

      {/* Liste des pistes */}
      <div className="bg-white dark:bg-dark-800 rounded-xl overflow-hidden shadow-lg">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-dark-600">
              <th className="text-left py-3 px-4 w-12 text-gray-500 dark:text-gray-400 font-normal">#</th>
              <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 font-normal">Titre</th>
              <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 font-normal hidden sm:table-cell">Durée</th>
            </tr>
          </thead>
          <tbody>
            {tracks.map((track, index) => (
              <tr
                key={track.id}
                className="border-b border-gray-100 dark:border-dark-700 hover:bg-gray-50 
                  dark:hover:bg-dark-700 transition-colors group"
              >
                <td className="py-3 px-4 w-12">
                  <button
                    onClick={() => handlePlayTrack(track)}
                    disabled={!track.preview}
                    className="w-8 h-8 flex items-center justify-center rounded-full 
                      text-gray-500 dark:text-gray-400 group-hover:text-accent 
                      group-hover:bg-accent/10 disabled:opacity-50 disabled:cursor-not-allowed
                      transition-all"
                  >
                    {track.preview ? (
                      <span className="group-hover:hidden">{index + 1}</span>
                    ) : null}
                    <svg
                      className={`w-5 h-5 ml-0.5 hidden group-hover:block ${!track.preview ? 'opacity-50' : ''}`}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </td>
                <td className="py-3 px-4">
                  <p className="font-medium text-gray-900 dark:text-white">{track.title}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                    {track.artist?.name}
                  </p>
                </td>
                <td className="py-3 px-4 text-gray-500 dark:text-gray-400 hidden sm:table-cell">
                  {formatTime(track.duration ? track.duration / 1000 : 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
