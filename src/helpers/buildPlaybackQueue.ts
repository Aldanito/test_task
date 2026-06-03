import type { Track } from '../types/track';
import { shuffleTracks } from './shuffleTracks';

export function buildPlaybackQueue(
  playlist: Track[],
  shuffle: boolean,
  currentTrackId?: string,
): Track[] {
  if (playlist.length === 0) return [];

  if (!shuffle) {
    return [...playlist];
  }

  const shuffled = shuffleTracks(playlist);
  if (!currentTrackId || shuffled.length <= 1) {
    return shuffled;
  }

  const index = shuffled.findIndex((t) => t.id === currentTrackId);
  if (index <= 0) return shuffled;

  const [current] = shuffled.splice(index, 1);
  return [current, ...shuffled];
}
