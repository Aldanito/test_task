import { useCallback, useRef } from 'react';

const FADE_DURATION_MS = 3000;
const FADE_STEP_MS = 50;

export function useVolumeFade() {
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearFade = useCallback(() => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  const fadeOut = useCallback(
    (
      audio: HTMLAudioElement,
      onComplete: () => void,
      savedVolume: number,
    ) => {
      clearFade();
      const startVolume = audio.volume;
      const steps = FADE_DURATION_MS / FADE_STEP_MS;
      const volumeStep = startVolume / steps;
      let currentStep = 0;

      fadeIntervalRef.current = setInterval(() => {
        currentStep += 1;
        audio.volume = Math.max(0, startVolume - volumeStep * currentStep);

        if (currentStep >= steps) {
          clearFade();
          audio.pause();
          audio.volume = savedVolume;
          onComplete();
        }
      }, FADE_STEP_MS);
    },
    [clearFade],
  );

  return { fadeOut, clearFade };
}
