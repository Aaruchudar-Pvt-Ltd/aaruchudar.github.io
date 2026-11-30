import { useEffect, useState, type RefObject } from 'react';

/**
 * Observes an element once and flips to `true` when it crosses the threshold.
 */
export function useInViewOnce<T extends Element>(
  ref: RefObject<T | null>,
  threshold = 0.2
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, inView]);

  return inView;
}
