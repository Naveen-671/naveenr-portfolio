import { useEffect, useState } from 'react';

interface Props {
  target: number;
  suffix?: string;
  duration?: number;
  isVisible: boolean;
}

export default function AnimatedCounter({ target, suffix = '', duration = 2000, isVisible }: Props) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setCount(current);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [isVisible, target, duration]);

  return (
    <span className="tabular-nums">
      {count}{suffix}
    </span>
  );
}
