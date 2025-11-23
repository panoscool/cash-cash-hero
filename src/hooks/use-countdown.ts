import { useEffect, useRef, useState } from "react";

type CountdownArgs = {
  duration: number;
  onComplete?: () => void;
  interval?: number;
  storageKey?: string;
};

export function useCountdown(args: CountdownArgs) {
  const {
    duration,
    onComplete,
    interval = 1000,
    storageKey = "countdown",
  } = args;

  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // On mount: check for saved end time
  useEffect(() => {
    const savedEnd = localStorage.getItem(storageKey);
    if (savedEnd) {
      const endTime = Number(savedEnd);
      const remaining = Math.floor((endTime - Date.now()) / 1000);
      if (remaining > 0) {
        setTimeLeft(remaining);
        setIsRunning(true);
      } else {
        localStorage.removeItem(storageKey);
        setTimeLeft(0);
        onComplete?.();
      }
    }
  }, [storageKey, onComplete]);

  useEffect(() => {
    if (!isRunning) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - interval / 1000;

        if (timerRef.current && next <= 0) {
          clearInterval(timerRef.current);
          localStorage.removeItem(storageKey);
          setIsRunning(false);
          onComplete?.();
          return 0;
        }

        return next;
      });
    }, interval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, interval, onComplete, storageKey]);

  const start = () => {
    const endTime = Date.now() + duration * 1000;
    localStorage.setItem(storageKey, endTime.toString());
    setTimeLeft(duration);
    setIsRunning(true);
  };

  const reset = () => {
    localStorage.removeItem(storageKey);
    setTimeLeft(duration);
    setIsRunning(false);
  };

  const stop = () => {
    setIsRunning(false);
    localStorage.removeItem(storageKey);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  return { timeLeft, isRunning, start, stop, reset };
}
