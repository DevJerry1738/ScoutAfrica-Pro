import { useEffect, useState } from 'react';

interface UseCounterOptions {
  start?: number;
  end: number;
  duration?: number;
  isInView: boolean;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export function useCounter({
  start = 0,
  end,
  duration = 2000,
  isInView,
  prefix = '',
  suffix = '',
  decimals = 0,
}: UseCounterOptions) {
  const [count, setCount] = useState(start);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!isInView || hasAnimated) return;
    setHasAnimated(true);

    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Elastic easing with slight overshoot
      const eased = progress === 1
        ? 1
        : 1 - Math.pow(2, -10 * progress) * Math.cos((progress * 10 - 0.75) * ((2 * Math.PI) / 3));

      const current = start + (end - start) * eased;
      setCount(Number(current.toFixed(decimals)));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, hasAnimated, start, end, duration, decimals]);

  const formatted = `${prefix}${count.toLocaleString()}${suffix}`;
  return { count, formatted };
}
