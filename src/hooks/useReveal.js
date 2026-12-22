import { useEffect } from 'react';

// Fades blocks in as they enter the viewport. Content already on screen is never hidden,
// and nothing is hidden without JavaScript or when reduced motion is requested.
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.remove('is-waiting');
        observer.unobserve(e.target);
      }),
      { rootMargin: '0px 0px -40px 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('is-waiting');
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, []);
}
