import { createContext } from 'react';
import type { Track } from '../types/track';

export interface FavoritesContextValue {
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  favoriteTracks: Track[];
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null);
