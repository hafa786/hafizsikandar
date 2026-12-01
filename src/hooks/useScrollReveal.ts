import { useEffect, useRef } from 'react';

export function useScrollReveal() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;

    if (!root || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-revealed', '');
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -24px 0px' });

    root.querySelectorAll('[data-reveal]:not([data-revealed])').forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return ref;
}
