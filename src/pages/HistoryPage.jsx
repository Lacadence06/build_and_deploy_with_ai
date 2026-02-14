import { useMusic } from '../context/MusicContext';
import Playlist from '../components/Playlist';

/**
 * Page de l'historique d'écoute
 */
export default function HistoryPage() {
  const { history } = useMusic();

  return (
    <div className="animate-fade-in pb-32">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Historique
      </h1>
      {history.length > 0 ? (
        <Playlist items={history} type="track" />
      ) : (
        <div className="text-center py-16 bg-white dark:bg-dark-800 rounded-2xl shadow-lg">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Aucun titre dans l&apos;historique
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Les titres que vous écoutez apparaîtront ici
          </p>
        </div>
      )}
    </div>
  );
}
