import { useCallback, useEffect, useRef, useState } from "react";

interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
  totalSeconds: number;
}

export function useCountdown(targetTimestampMs: number): CountdownValues {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const calc = useCallback((): CountdownValues => {
    const now = Date.now();
    const diff = targetTimestampMs - now;
    if (diff <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isExpired: true,
        totalSeconds: 0,
      };
    }
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { days, hours, minutes, seconds, isExpired: false, totalSeconds };
  }, [targetTimestampMs]);

  const [values, setValues] = useState<CountdownValues>(calc);

  useEffect(() => {
    setValues(calc());
    intervalRef.current = setInterval(() => {
      const next = calc();
      setValues(next);
      if (next.isExpired && intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [calc]);

  return values;
}
