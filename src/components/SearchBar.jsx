import { useState, useCallback } from 'react';
import { debounce } from '../utils/debounce';
import { search, searchArtists, searchAlbums, searchTracks } from '../services/deezerAPI';

/**
 * Barre de recherche avec debouncing et filtres
 */
export default function SearchBar({ onSearch, onResults, isLoading, setLoading }) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [error, setError] = useState(null);

  const performSearch = useCallback(async (searchQuery, filter = 'all') => {
    if (!searchQuery.trim()) {
      onResults?.({ tracks: [], albums: [], artists: [] });
      return;
    }

    setLoading?.(true);
    setError(null);

    try {
      let results = { tracks: [], albums: [], artists: [] };

      if (filter === 'all') {
        const [tracksRes, albumsRes, artistsRes] = await Promise.all([
          searchTracks(searchQuery, 0, 10),
          searchAlbums(searchQuery, 0, 10),
          searchArtists(searchQuery, 0, 10),
        ]);
        results = {
          tracks: tracksRes.data || [],
          albums: albumsRes.data || [],
          artists: artistsRes.data || [],
        };
      } else if (filter === 'tracks') {
        const res = await searchTracks(searchQuery, 0, 25);
        results.tracks = res.data || [];
      } else if (filter === 'albums') {
        const res = await searchAlbums(searchQuery, 0, 25);
        results.albums = res.data || [];
      } else if (filter === 'artists') {
        const res = await searchArtists(searchQuery, 0, 25);
        results.artists = res.data || [];
      }

      onSearch?.(searchQuery);
      onResults?.(results);
    } catch (err) {
      setError(err.message || 'Erreur lors de la recherche');
      onResults?.({ tracks: [], albums: [], artists: [] });
    } finally {
      setLoading?.(false);
    }
  }, [onSearch, onResults, setLoading]);

  const debouncedSearch = useCallback(
    debounce((q, filter) => performSearch(q, filter), 400),
    [performSearch]
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value, activeFilter);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    if (query.trim()) {
      performSearch(query, filter);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      performSearch(query, activeFilter);
    }
  };

  const filters = [
    { id: 'all', label: 'Tout' },
    { id: 'tracks', label: 'Titres' },
    { id: 'albums', label: 'Albums' },
    { id: 'artists', label: 'Artistes' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="search"
          value={query}
          onChange={handleChange}
          placeholder="Rechercher des artistes, albums ou titres..."
          className="w-full px-5 py-3 pl-12 rounded-full bg-white dark:bg-dark-700 
            text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
            border border-gray-200 dark:border-dark-600 
            focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent
            transition-all duration-200"
          aria-label="Recherche musique"
        />
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </form>

      <div className="flex flex-wrap gap-2 mt-3 justify-center">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => handleFilterChange(f.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeFilter === f.id
                ? 'bg-accent text-white'
                : 'bg-gray-200 dark:bg-dark-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-dark-500'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-500 text-center" role="alert">
          {error}
        </p>
      )}

      {isLoading && (
        <div className="flex justify-center mt-3" aria-hidden="true">
          <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
