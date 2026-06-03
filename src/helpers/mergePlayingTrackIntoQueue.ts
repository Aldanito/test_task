import type { Track } from '../types/track';

export function mergePlayingTrackIntoQueue(
  list: Track[],
  currentTrack: Track | null,
): Track[] {
  if (!currentTrack || list.some((t) => t.id === currentTrack.id)) {
    return list;
  }
  return [currentTrack, ...list];
}
