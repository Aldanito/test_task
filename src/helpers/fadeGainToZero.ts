import type { AudioGainGraph } from './attachAudioGain';

const FADE_SECONDS = 3;

export function fadeGainToZero(
  graph: AudioGainGraph,
  onComplete: () => void,
): () => void {
  const { context, gain } = graph;

  void context.resume();

  const now = context.currentTime;
  const currentGain = gain.gain.value;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(currentGain, now);
  gain.gain.linearRampToValueAtTime(0.001, now + FADE_SECONDS);

  const timeoutId = window.setTimeout(() => {
    onComplete();
    const resetAt = context.currentTime;
    gain.gain.cancelScheduledValues(resetAt);
    gain.gain.setValueAtTime(1, resetAt);
  }, FADE_SECONDS * 1000 + 80);

  return () => {
    window.clearTimeout(timeoutId);
    const cancelAt = context.currentTime;
    gain.gain.cancelScheduledValues(cancelAt);
    gain.gain.setValueAtTime(1, cancelAt);
  };
}
