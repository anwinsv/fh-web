import { useEffect, useState } from 'react';
import './PreloaderSplit.css';
import mascot from '../assets/images/fh_mascot.svg';

// Timings in ms – keep in sync with the 4s keyframes in PreloaderSplit.css
const HERO_START_MS = 3100; // halves start to open -> Header/Hero entrances begin
const UNMOUNT_MS = 4000;    // halves are gone -> remove the preloader
const REDUCED_UNMOUNT_MS = 300;

function Half({ pos }) {
  return (
    <div className={`pl-half pl-${pos}`}>
      <i className="pl-ln pl-l" />
      <i className="pl-ln pl-r" />
      <i className="pl-gl pl-l" />
      <i className="pl-gl pl-r" />
    </div>
  );
}

/**
 * Preloader C ("Split reveal") – drop-in interchangeable with <Preloader />.
 * Mirrors the exact { onHeroStart, onComplete } callback contract.
 */
export default function PreloaderSplit({ onHeroStart, onComplete }) {
  const [reduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // scroll lock (App.jsx keeps Lenis stopped while mounted)

    const heroTimer = window.setTimeout(
      () => onHeroStart?.(),
      reduced ? 0 : HERO_START_MS
    );
    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete?.();
    }, reduced ? REDUCED_UNMOUNT_MS : UNMOUNT_MS);

    return () => {
      window.clearTimeout(heroTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onHeroStart, onComplete, reduced]);

  return (
    <div
      className={`pl-split${reduced ? ' pl-reduced' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <Half pos="top" />
      <Half pos="bottom" />
      <div className="pl-orb-wrap" aria-hidden="true">
        <div className="pl-orb">
          <span className="pl-glass" />
          <img className="pl-logo" src={mascot} alt="" />
        </div>
        <span className="pl-ring" />
      </div>
    </div>
  );
}
