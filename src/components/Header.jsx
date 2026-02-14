import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

/**
 * En-tête avec navigation et bascule thème
 */
export default function Header() {
  const { isDark, toggleTheme } = useTheme();

  const navItems = [
    { to: '/', label: 'Accueil' },
    { to: '/favorites', label: 'Favoris' },
    { to: '/history', label: 'Historique' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-dark-900/80 backdrop-blur-md 
      border-b border-gray-200 dark:border-dark-700">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="text-2xl">🎵</span>
            <span className="font-bold text-xl text-gray-900 dark:text-white">
              MusicApp
            </span>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2 flex-wrap" aria-label="Navigation principale">
            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-sm sm:text-base ${
                    isActive
                      ? 'bg-accent text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-700'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-gray-600 dark:text-gray-300 
              hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors"
            aria-label={isDark ? 'Mode clair' : 'Mode sombre'}
          >
            {isDark ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
