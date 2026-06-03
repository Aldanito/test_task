import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AudioPlayerProvider } from './context/AudioPlayerContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { AppLayout } from './components/layout/AppLayout';
import { LibraryPage } from './pages/LibraryPage';
import { FavoritesPage } from './pages/FavoritesPage';

function App() {
  return (
    <BrowserRouter>
      <FavoritesProvider>
        <AudioPlayerProvider>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<LibraryPage />} />
              <Route path="favorites" element={<FavoritesPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AudioPlayerProvider>
      </FavoritesProvider>
    </BrowserRouter>
  );
}

export default App;
