import { createContext, useContext, useState, useCallback, useRef } from 'react';

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('music-app-favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('music-app-history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const audioRef = useRef(null);

  const playTrack = useCallback((track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    setHistory(prev => {
      const filtered = prev.filter(t => t.id !== track.id);
      const updated = [track, ...filtered].slice(0, 50);
      localStorage.setItem('music-app-history', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const togglePlayPause = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const toggleFavorite = useCallback((track) => {
    setFavorites(prev => {
      const exists = prev.find(t => t.id === track.id);
      const updated = exists 
        ? prev.filter(t => t.id !== track.id)
        : [...prev, track];
      localStorage.setItem('music-app-favorites', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isFavorite = useCallback((trackId) => {
    return favorites.some(t => t.id === trackId);
  }, [favorites]);

  const value = {
    currentTrack,
    isPlaying,
    progress,
    volume,
    favorites,
    history,
    audioRef,
    setCurrentTrack,
    setIsPlaying,
    setProgress,
    setVolume,
    playTrack,
    togglePlayPause,
    toggleFavorite,
    isFavorite,
  };

  return (
    <MusicContext.Provider value={value}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within MusicProvider');
  }
  return context;
}
