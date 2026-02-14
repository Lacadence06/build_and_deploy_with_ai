import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import Playlist from '../components/Playlist';
import { getCharts } from '../services/deezerAPI';

/**
 * Page d'accueil avec recherche et tendances
 */
export default function HomePage() {
  const [results, setResults] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [charts, setCharts] = useState(null);
  const [chartsLoading, setChartsLoading] = useState(true);

  useEffect(() => {
    const fetchCharts = async () => {
      try {
        const data = await getCharts();
        setCharts(data);
      } catch {
        setCharts(null);
      } finally {
        setChartsLoading(false);
      }
    };
    fetchCharts();
  }, []);

  const handleResults = (data) => {
    setResults(data);
  };

  const hasResults = results && (
    results.tracks?.length ||
    results.albums?.length ||
    results.artists?.length
  );

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Section recherche */}
      <section className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Découvrez votre musique
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Recherchez des artistes, albums et titres
        </p>
        <SearchBar
          onSearch={setSearchQuery}
          onResults={handleResults}
          isLoading={loading}
          setLoading={setLoading}
        />
      </section>

      {/* Résultats de recherche */}
      {hasResults && (
        <section className="space-y-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Résultats pour &quot;{searchQuery}&quot;
          </h2>
          {results.tracks?.length > 0 && (
            <Playlist title="Titres" items={results.tracks} type="track" />
          )}
          {results.albums?.length > 0 && (
            <Playlist title="Albums" items={results.albums} type="album" />
          )}
          {results.artists?.length > 0 && (
            <Playlist title="Artistes" items={results.artists} type="artist" />
          )}
        </section>
      )}

      {/* Tendances (si pas de recherche ou résultats vides) */}
      {(!hasResults || !searchQuery) && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Tendances
          </h2>
          {chartsLoading ? (
            <div className="flex justify-center py-16">
              <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
            </div>
          ) : charts ? (
            <div className="space-y-10">
              {charts.tracks?.data?.length > 0 && (
                <Playlist title="Top Titres" items={charts.tracks.data} type="track" />
              )}
              {charts.albums?.data?.length > 0 && (
                <Playlist title="Top Albums" items={charts.albums.data} type="album" />
              )}
              {charts.artists?.data?.length > 0 && (
                <Playlist title="Top Artistes" items={charts.artists.data} type="artist" />
              )}
              {charts.playlists?.data?.length > 0 && (
                <Playlist
                  title="Playlists populaires"
                  items={charts.playlists.data}
                  type="playlist"
                />
              )}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              Impossible de charger les tendances
            </p>
          )}
        </section>
      )}
    </div>
  );
}
