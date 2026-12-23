import { useEffect, useRef, useState } from 'react';

/**
 * Drives requestAnimationFrame for SVG scenes while:
 * 1. Pausing automatically when off-screen (IntersectionObserver).
 * 2. Respecting prefers-reduced-motion (returns static pose time).
 */
export function useSceneAnimation(staticTime = 0.35) {
  const containerRef = useRef(null);
  const [time, setTime] = useState(staticTime);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !isVisible) {
      if (reducedMotion) setTime(staticTime);
      return;
    }

    let rafId;
    let start = null;
    const tick = (now) => {
      if (start === null) start = now;
      setTime((now - start) / 1000);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, reducedMotion, staticTime]);

  return { containerRef, time, reducedMotion };
}
