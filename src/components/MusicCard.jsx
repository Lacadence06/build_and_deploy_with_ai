import { Link } from 'react-router-dom';
import { useMusic } from '../context/MusicContext';

/**
 * Carte affichant un titre, album ou artiste
 * @param {Object} props - item: données Deezer, type: 'track' | 'album' | 'artist'
 */
export default function MusicCard({ item, type = 'track' }) {
  const { playTrack, toggleFavorite, isFavorite } = useMusic();

  if (!item) return null;

  const handlePlay = () => {
    if (type === 'track' && item.preview) {
      playTrack({
        id: item.id,
        title: item.title,
        artist: item.artist?.name,
        album: item.album?.title,
        cover: item.album?.cover_medium || item.cover_medium,
        preview: item.preview,
        duration: item.duration,
      });
    } else if (type === 'track' && !item.preview) {
      // Pas de preview disponible
      return;
    }
  };

  const hasPreview = type === 'track' && item.preview;
  const imageUrl = item.album?.cover_medium || item.cover_medium || item.cover || item.picture_medium || '';
  const title = item.title || item.name;
  const subtitle = type === 'track' 
    ? item.artist?.name 
    : type === 'album' 
      ? item.artist?.name 
      : `${item.nb_fan?.toLocaleString() || 0} fans`;

  const Wrapper = type === 'album' 
    ? ({ children }) => <Link to={`/album/${item.id}`} className="block">{children}</Link>
    : type === 'artist'
      ? ({ children }) => <Link to={`/artist/${item.id}`} className="block">{children}</Link>
      : item.link
        ? ({ children }) => <a href={item.link} target="_blank" rel="noopener noreferrer" className="block">{children}</a>
        : ({ children }) => <div className="block cursor-pointer">{children}</div>;

  return (
    <article
      className="group relative bg-white dark:bg-dark-700 rounded-xl overflow-hidden
        shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in
        hover:scale-[1.02] cursor-pointer"
    >
      <Wrapper>
        <div className="relative aspect-square overflow-hidden bg-gray-200 dark:bg-dark-600">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Overlay Play */}
          {hasPreview && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handlePlay();
              }}
              className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 
                group-hover:opacity-100 transition-opacity duration-300"
              aria-label={`Lire ${title}`}
            >
              <span className="w-14 h-14 rounded-full bg-accent flex items-center justify-center 
                shadow-lg transform group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
          )}

          {/* Badge Favori pour les titres */}
          {type === 'track' && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite({
                  id: item.id,
                  title: item.title,
                  artist: item.artist?.name,
                  album: item.album?.title,
                  cover: imageUrl,
                  preview: item.preview,
                  duration: item.duration,
                });
              }}
              className="absolute top-2 right-2 w-9 h-9 rounded-full bg-black/50 
                flex items-center justify-center text-white hover:bg-accent transition-colors z-10"
              aria-label={isFavorite(item.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            >
              <svg
                className={`w-5 h-5 ${isFavorite(item.id) ? 'fill-current text-red-500' : ''}`}
                fill={isFavorite(item.id) ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          )}
        </div>

        <div className="p-3">
          <h3 className="font-semibold text-gray-900 dark:text-white truncate">{title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{subtitle}</p>
        </div>
      </Wrapper>
    </article>
  );
}
