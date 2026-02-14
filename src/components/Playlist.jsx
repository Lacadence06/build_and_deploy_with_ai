import { Link } from 'react-router-dom';
import MusicCard from './MusicCard';

/**
 * Affichage des playlists tendances et des résultats
 */
export default function Playlist({ title, items = [], type = 'track', emptyMessage }) {
  if (!items?.length) {
    return (
      <section className="mb-12 animate-fade-in">
        {title && (
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{title}</h2>
        )}
        <p className="text-gray-500 dark:text-gray-400 py-8 text-center">
          {emptyMessage || 'Aucun résultat'}
        </p>
      </section>
    );
  }

  return (
    <section className="mb-12 animate-fade-in">
      {title && (
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{title}</h2>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {items.map((item) => (
          type === 'playlist' ? (
            <Link
              key={item.id}
              to={`/playlist/${item.id}`}
              className="block group"
            >
              <article className="bg-white dark:bg-dark-700 rounded-xl overflow-hidden shadow-md 
                hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <div className="relative aspect-square overflow-hidden bg-gray-200 dark:bg-dark-600">
                  <img
                    src={item.picture_medium || item.picture}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                    {item.user?.name || `${item.nb_tracks || 0} titres`}
                  </p>
                </div>
              </article>
            </Link>
          ) : (
            <MusicCard key={item.id} item={item} type={type} />
          )
        ))}
      </div>
    </section>
  );
}
