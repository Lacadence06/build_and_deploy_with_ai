import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MusicProvider } from './context/MusicContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AlbumDetails from './components/AlbumDetails';

import ArtistDetails from './pages/ArtistDetails';
import PlaylistDetails from './pages/PlaylistDetails';
import FavoritesPage from './pages/FavoritesPage';
import HistoryPage from './pages/HistoryPage';

function App() {
  return (
    <ThemeProvider>
      <MusicProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="album/:id" element={<AlbumDetails />} />
              <Route path="artist/:id" element={<ArtistDetails />} />
              <Route path="playlist/:id" element={<PlaylistDetails />} />
              <Route path="favorites" element={<FavoritesPage />} />
              <Route path="history" element={<HistoryPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </MusicProvider>
    </ThemeProvider>
  );
}

export default App;
