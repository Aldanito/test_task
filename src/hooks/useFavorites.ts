import { useCallback, useEffect, useState } from 'react';
import { tracks } from '../data/tracks';
import { readFavoriteIds, writeFavoriteIds } from '../helpers/favorites/readFavoriteIds';
import type { Track } from '../types/track';

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(readFavoriteIds);

  useEffect(() => {
    writeFavoriteIds(favoriteIds);
  }, [favoriteIds]);

  const isFavorite = useCallback(
    (id: string) => favoriteIds.includes(id),
    [favoriteIds],
  );

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id],
    );
  }, []);

  const favoriteTracks: Track[] = tracks.filter((t) => favoriteIds.includes(t.id));

  return { isFavorite, toggleFavorite, favoriteTracks };
}
