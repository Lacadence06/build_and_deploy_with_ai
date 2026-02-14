import { useRef, useEffect, useCallback } from 'react';
import { useMusic } from '../context/MusicContext';
import { formatTime } from '../utils/formatTime';

/**
 * Lecteur audio avec contrôles play/pause, progression et volume
 */
export default function Player() {
  const {
    currentTrack,
    isPlaying,
    progress,
    volume,
    audioRef,
    setProgress,
    setVolume,
    setIsPlaying,
    setCurrentTrack,
    togglePlayPause,
  } = useMusic();

  const progressRef = useRef(null);

  // Gestion de l'audio
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    audio.src = currentTrack.preview || '';
    audio.volume = volume;

    if (isPlaying && currentTrack.preview) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [currentTrack, isPlaying, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    const handleError = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [currentTrack, setIsPlaying, setProgress]);

  const handleProgressClick = useCallback((e) => {
    const audio = audioRef.current;
    const bar = progressRef.current;
    if (!audio || !bar || !currentTrack?.preview) return;

    const rect = bar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * audio.duration;

    if (!isNaN(newTime)) {
      audio.currentTime = newTime;
      setProgress(percent * 100);
    }
  }, [currentTrack, setProgress]);

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  if (!currentTrack) {
    return null;
  }

  const currentTime = audioRef.current?.currentTime || 0;
  const duration = audioRef.current?.duration || currentTrack.duration / 1000 || 0;

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-dark-800 dark:bg-dark-900 border-t 
      border-gray-200 dark:border-dark-600 z-50 shadow-2xl">
      <audio ref={audioRef} preload="metadata" />

      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Barre de progression */}
        <div
          ref={progressRef}
          onClick={handleProgressClick}
          className="absolute top-0 left-0 right-0 h-1 bg-gray-700 cursor-pointer group"
          role="slider"
          aria-label="Progression du morceau"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              const audio = audioRef.current;
              if (audio) audio.currentTime = Math.max(0, audio.currentTime - 5);
            } else if (e.key === 'ArrowRight') {
              const audio = audioRef.current;
              if (audio) audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
            }
          }}
        >
          <div
            className="h-full bg-accent transition-all duration-100 group-hover:bg-accent/90"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center gap-4">
          {/* Track info */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <img
              src={currentTrack.cover}
              alt={currentTrack.title}
              className="w-12 h-12 rounded-md object-cover flex-shrink-0"
            />
            <div className="min-w-0">
              <p className="font-medium text-white truncate">{currentTrack.title}</p>
              <p className="text-sm text-gray-400 truncate">{currentTrack.artist}</p>
            </div>
          </div>

          {/* Contrôles centraux */}
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button
                onClick={togglePlayPause}
                disabled={!currentTrack.preview}
                className="w-12 h-12 rounded-full bg-accent hover:bg-accent/90 
                  flex items-center justify-center text-white disabled:opacity-50 
                  disabled:cursor-not-allowed transition-all hover:scale-110"
                aria-label={isPlaying ? 'Pause' : 'Lecture'}
              >
                {isPlaying ? (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span>{formatTime(currentTime)}</span>
              <span>/</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Volume */}
          <div className="flex items-center gap-2 w-32 flex-shrink-0">
            <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
            </svg>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="w-full h-1.5 bg-gray-600 rounded-lg appearance-none cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 
                [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full 
                [&::-webkit-slider-thumb]:bg-accent [&::-webkit-slider-thumb]:cursor-pointer"
              aria-label="Volume"
            />
          </div>
        </div>

        {!currentTrack.preview && (
          <p className="text-xs text-amber-500 mt-1 text-center">
            Aperçu non disponible pour ce titre
          </p>
        )}
      </div>
    </footer>
  );
}
