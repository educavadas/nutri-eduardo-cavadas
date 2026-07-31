'use client';

import {useEffect} from 'react';

/** Longest load-time entrance: headline line 2 (180ms delay + 1100ms), plus slack. */
const LOAD_SETTLE_MS = 2200;
/** Longest ladder entrance: rung 4 (360ms delay + 1000ms), plus slack. */
const CLIMB_SETTLE_MS = 1600;

/**
 * Plays the ladder climb once, when the plan rungs first scroll into view, and
 * guarantees every entrance on the page ends up in its finished state.
 *
 * The settle timers are the safety net. Browsers suspend CSS animations in a
 * hidden document, and `animation-fill-mode: both` then pins the element at its
 * `from` keyframe — which for these entrances means invisible. Observed in
 * practice: a ladder whose prices were stranded at `opacity: 0`. Once the
 * animation has had time to finish, `motion-settled` drops the declaration
 * entirely so the element falls back to its natural, visible styles. If the
 * animation did play, removing it afterwards is invisible.
 *
 * Timers still fire in a hidden document (throttled, not cancelled), so this
 * resolves even in the case that strands the animation.
 */
export function RungReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const loadTimer = window.setTimeout(
      () => root.classList.add('motion-settled'),
      LOAD_SETTLE_MS,
    );

    const ladder = document.querySelector<HTMLElement>('.rungs');
    if (!ladder || typeof IntersectionObserver === 'undefined') {
      return () => window.clearTimeout(loadTimer);
    }

    // Records progress on the element so the wiring can be inspected in
    // DevTools: "armed" means the observer is watching, "done" means it fired.
    ladder.dataset.reveal = 'armed';
    let climbTimer = 0;

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          ladder.classList.add('is-climbing');
          ladder.dataset.reveal = 'done';
          // Settles relative to the trigger, not to page load — the ladder is
          // usually reached long after the load timer has already run.
          climbTimer = window.setTimeout(
            () => ladder.classList.add('climb-settled'),
            CLIMB_SETTLE_MS,
          );
          observer.disconnect();
        }
      },
      // Fires while the ladder is still below the fold, so the rungs take their
      // starting offset off-screen and the visitor only ever sees them arrive.
      {rootMargin: '0px 0px 120px 0px', threshold: 0},
    );

    observer.observe(ladder);

    return () => {
      observer.disconnect();
      window.clearTimeout(loadTimer);
      window.clearTimeout(climbTimer);
    };
  }, []);

  return null;
}
