import { useMusic } from '../context/MusicContext';
import Playlist from '../components/Playlist';

/**
 * Page des favoris
 */
export default function FavoritesPage() {
  const { favorites } = useMusic();

  return (
    <div className="animate-fade-in pb-32">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Mes Favoris
      </h1>
      {favorites.length > 0 ? (
        <Playlist items={favorites} type="track" />
      ) : (
        <div className="text-center py-16 bg-white dark:bg-dark-800 rounded-2xl shadow-lg">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Aucun titre en favori
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Cliquez sur le cœur des titres pour les ajouter à vos favoris
          </p>
        </div>
      )}
    </div>
  );
}
