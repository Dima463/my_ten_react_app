import { Route, Routes } from 'react-router-dom';
import { CreateAdPage } from './pages/CreateAdPage';
import { DetailsPage } from './pages/DetailsPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/ad/:id" element={<DetailsPage />} />
      <Route path="/create" element={<CreateAdPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
