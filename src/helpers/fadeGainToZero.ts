import type { AudioGainGraph } from './attachAudioGain';

const FADE_SECONDS = 3;

export function fadeGainToZero(
  graph: AudioGainGraph,
  onComplete: () => void,
): () => void {
  const { context, gain } = graph;

  void context.resume();

  const now = context.currentTime;
  const currentGain = Math.max(gain.gain.value, 0.001);
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(currentGain, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + FADE_SECONDS);

  const timeoutId = window.setTimeout(() => {
    const end = context.currentTime;
    gain.gain.cancelScheduledValues(end);
    gain.gain.setValueAtTime(0.001, end);
    onComplete();
  }, FADE_SECONDS * 1000 + 50);

  return () => {
    window.clearTimeout(timeoutId);
  };
}
