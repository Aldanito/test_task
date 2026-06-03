import type { AudioGainGraph } from './attachAudioGain';

export function resetAudioGain(graph: AudioGainGraph): void {
  const now = graph.context.currentTime;
  graph.gain.gain.cancelScheduledValues(now);
  graph.gain.gain.setValueAtTime(1, now);
}
