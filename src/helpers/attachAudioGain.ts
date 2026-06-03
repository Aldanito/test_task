export interface AudioGainGraph {
  context: AudioContext;
  gain: GainNode;
}

const graphByAudio = new WeakMap<HTMLAudioElement, AudioGainGraph>();

export function attachAudioGain(audio: HTMLAudioElement): AudioGainGraph {
  const existing = graphByAudio.get(audio);
  if (existing) {
    return existing;
  }

  const context = new AudioContext();
  const source = context.createMediaElementSource(audio);
  const gain = context.createGain();
  gain.gain.value = 1;
  source.connect(gain);
  gain.connect(context.destination);

  const graph = { context, gain };
  graphByAudio.set(audio, graph);
  return graph;
}
