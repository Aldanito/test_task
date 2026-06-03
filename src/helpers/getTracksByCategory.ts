import type { FilterCategory, Track } from '../types/track';

export function getTracksByCategory(
  allTracks: Track[],
  category: FilterCategory,
): Track[] {
  if (category === 'all') {
    return allTracks;
  }
  return allTracks.filter((track) => track.category === category);
}
