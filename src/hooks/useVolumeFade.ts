import { useCallback, useRef } from 'react';
import { attachAudioGain } from '../helpers/attachAudioGain';
import { fadeGainToZero } from '../helpers/fadeGainToZero';

export function useVolumeFade() {
  const cancelFadeRef = useRef<(() => void) | null>(null);

  const clearFade = useCallback(() => {
    if (cancelFadeRef.current) {
      cancelFadeRef.current();
      cancelFadeRef.current = null;
    }
  }, []);

  const fadeOut = useCallback(
    (audio: HTMLAudioElement, onComplete: () => void) => {
      clearFade();
      const graph = attachAudioGain(audio);
      cancelFadeRef.current = fadeGainToZero(graph, () => {
        cancelFadeRef.current = null;
        audio.pause();
        onComplete();
      });
    },
    [clearFade],
  );

  return { fadeOut, clearFade };
}
