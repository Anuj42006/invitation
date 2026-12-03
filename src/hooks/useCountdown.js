import { useState, useEffect } from 'react';

function calculateRemaining(targetMs) {
  if (Number.isNaN(targetMs)) {
    return { status: 'invalid', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { status: 'expired', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { status: 'counting', days, hours, minutes, seconds };
}

/**
 * Real-time countdown hook supporting ISO timestamps with explicit timezone offsets.
 * Gracefully handles invalid date strings and expired target dates.
 */
export function useCountdown(targetDateISO) {
  const targetMs = targetDateISO ? Date.parse(targetDateISO) : NaN;
  const [timeLeft, setTimeLeft] = useState(() => calculateRemaining(targetMs));

  useEffect(() => {
    const initial = calculateRemaining(targetMs);
    setTimeLeft(initial);

    if (initial.status !== 'counting') {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      const next = calculateRemaining(targetMs);
      setTimeLeft(next);
      if (next.status !== 'counting') {
        window.clearInterval(intervalId);
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [targetMs]);

  return timeLeft;
}

export default useCountdown;
