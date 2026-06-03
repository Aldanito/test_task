import { useCallback, useEffect, useRef, useState } from 'react';

export function useSleepTimer(onExpire: () => void) {
  const [remainingMs, setRemainingMs] = useState<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const endTimeRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    endTimeRef.current = null;
    setRemainingMs(null);
  }, []);

  const startTimer = useCallback(
    (minutes: number) => {
      clearTimer();
      const ms = minutes * 60 * 1000;
      endTimeRef.current = Date.now() + ms;
      setRemainingMs(ms);

      timeoutRef.current = setTimeout(() => {
        clearTimer();
        onExpire();
      }, ms);

      intervalRef.current = setInterval(() => {
        if (endTimeRef.current) {
          const left = Math.max(0, endTimeRef.current - Date.now());
          setRemainingMs(left);
          if (left <= 0) clearTimer();
        }
      }, 1000);
    },
    [clearTimer, onExpire],
  );

  useEffect(() => () => clearTimer(), [clearTimer]);

  return { remainingMs, startTimer, clearTimer };
}
