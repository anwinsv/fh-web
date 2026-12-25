import { useEffect, useState } from 'react';
import './PreloaderRise.css';
import mascot from '../assets/images/fh_mascot.svg';

// Timings in ms — keep in sync with keyframes in PreloaderRise.css
const HERO_START_MS = 1250; // Logo lands at top bar -> curtain dissolves & Header fades in
const UNMOUNT_MS = 2050;    // Curtain gone & Header fully settled -> unmount preloader
const REDUCED_UNMOUNT_MS = 300;

/**
 * Preloader ("Rise") — drop-in interchangeable with <Preloader /> & <PreloaderSplit />.
 * Mirrors the exact { onHeroStart, onComplete } callback contract.
 */
export default function PreloaderRise({ onHeroStart, onComplete }) {
  const [reduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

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
      className={reduced ? 'pl-rise-reduced' : undefined}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="pl-rise-bg" aria-hidden="true" />
      <div className="pl-rise-bar" aria-hidden="true">
        <img className="pl-rise-logo" src={mascot} alt="" />
        <span className="pl-rise-wordmark">FLAME HEAD</span>
      </div>
    </div>
  );
}
