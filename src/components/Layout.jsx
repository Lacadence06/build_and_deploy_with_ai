import { Outlet } from 'react-router-dom';
import Header from './Header';
import Player from './Player';

/**
 * Layout principal avec header et player fixe
 */
export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900 transition-colors">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 pb-36">
        <Outlet />
      </main>
      <Player />
    </div>
  );
}
