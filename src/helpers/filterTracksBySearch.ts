import type { Track } from '../types/track';

export function filterTracksBySearch(tracks: Track[], query: string): Track[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return tracks;
  }
  return tracks.filter((track) => track.title.toLowerCase().includes(normalized));
}
