import type { ReactNode } from 'react';
import { useFavorites } from '../hooks/useFavorites';
import { FavoritesContext } from './favoritesContext';

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const value = useFavorites();
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
