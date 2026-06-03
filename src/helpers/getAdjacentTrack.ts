import type { Track } from '../types/track';

export function getAdjacentTrack(
  playlist: Track[],
  currentId: string,
  direction: 'next' | 'prev',
): Track | null {
  const index = playlist.findIndex((t) => t.id === currentId);
  if (index === -1) return null;

  const nextIndex = direction === 'next' ? index + 1 : index - 1;
  if (nextIndex < 0 || nextIndex >= playlist.length) {
    return null;
  }
  return playlist[nextIndex];
}
