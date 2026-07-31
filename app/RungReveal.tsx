'use client';

import {useEffect} from 'react';

/**
 * Plays the ladder climb once, when the plan rungs first scroll into view.
 *
 * IntersectionObserver rather than `animation-timeline: view()`: the scroll-driven
 * version was built twice and never drove reliably, and a focal moment that may
 * or may not run is not a focal moment. This API has been stable for years.
 *
 * The class is additive — with JavaScript off, or if the observer never fires,
 * no animation is declared at all and the rungs simply sit where they belong.
 * Nothing here can hide the prices.
 */
export function RungReveal() {
  useEffect(() => {
    const ladder = document.querySelector<HTMLElement>('.rungs');
    if (!ladder) return;

    // No observer support: leave the ladder static rather than risk a stuck state.
    if (typeof IntersectionObserver === 'undefined') return;

    // Records progress on the element so the wiring can be inspected in
    // DevTools: "armed" means the observer is watching, "done" means it fired.
    ladder.dataset.reveal = 'armed';

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          ladder.classList.add('is-climbing');
          ladder.dataset.reveal = 'done';
          observer.disconnect();
        }
      },
      // Fires while the ladder is still below the fold, so the rungs take their
      // starting offset off-screen and the visitor only ever sees them arrive.
      {rootMargin: '0px 0px 120px 0px', threshold: 0},
    );

    observer.observe(ladder);
    return () => observer.disconnect();
  }, []);

  return null;
}
