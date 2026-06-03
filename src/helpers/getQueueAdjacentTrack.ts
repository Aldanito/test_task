import type { Track } from '../types/track';

export function getQueueAdjacentTrack(
  queue: Track[],
  currentId: string,
  direction: 'next' | 'prev',
): Track | null {
  const index = queue.findIndex((t) => t.id === currentId);
  if (index === -1) return null;

  const nextIndex = direction === 'next' ? index + 1 : index - 1;
  if (nextIndex < 0 || nextIndex >= queue.length) {
    return null;
  }
  return queue[nextIndex];
}
