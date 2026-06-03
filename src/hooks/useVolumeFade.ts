import { useCallback, useRef } from 'react';
import { attachAudioGain } from '../helpers/attachAudioGain';
import { fadeGainToZero } from '../helpers/fadeGainToZero';
import { resetAudioGain } from '../helpers/resetAudioGain';

export function useVolumeFade() {
  const cancelFadeRef = useRef<(() => void) | null>(null);

  const clearFade = useCallback((audio?: HTMLAudioElement | null) => {
    if (cancelFadeRef.current) {
      cancelFadeRef.current();
      cancelFadeRef.current = null;
    }
    if (audio) {
      resetAudioGain(attachAudioGain(audio));
    }
  }, []);

  const fadeOut = useCallback(
    (audio: HTMLAudioElement, onComplete: () => void) => {
      clearFade(audio);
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
