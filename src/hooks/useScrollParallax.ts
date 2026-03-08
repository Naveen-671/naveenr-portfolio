import { useState, useEffect, useCallback } from 'react';

export function useScrollParallax() {
  const [scrollY, setScrollY] = useState(0);

  const onScroll = useCallback(() => {
    setScrollY(window.scrollY);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  /** Returns a CSS translateY value based on scroll position and speed factor */
  const parallax = (speed: number) => scrollY * speed;

  return { scrollY, parallax };
}
