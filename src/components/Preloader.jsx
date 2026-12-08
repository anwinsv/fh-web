import React, { useEffect, useState } from 'react';
import mascotSvg from '../assets/images/fh_mascot.svg';
import './Preloader.css';

const HERO_TRIGGER_MS = 2800;
const REMOVE_MS = 4000;
const REDUCED_REMOVE_MS = 320;

export default function Preloader({ onHeroStart, onComplete }) {
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
  const [revealing, setRevealing] = useState(false);
  const supportsAtProperty = typeof CSS !== 'undefined' && typeof CSS.registerProperty === 'function';

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (reducedMotion) {
      onHeroStart?.();
      const doneTimer = window.setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        onComplete?.();
      }, REDUCED_REMOVE_MS);
      return () => {
        window.clearTimeout(doneTimer);
        document.body.style.overflow = prevOverflow;
      };
    }

    const heroTimer = window.setTimeout(() => {
      setRevealing(true);
      onHeroStart?.();
    }, HERO_TRIGGER_MS);

    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete?.();
    }, REMOVE_MS);

    return () => {
      window.clearTimeout(heroTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onHeroStart, onComplete, reducedMotion]);

  return (
    <div
      role="status"
      aria-label="Loading Flame Head"
      className={`preloader${revealing ? ' preloader--revealing' : ''}${
        reducedMotion ? ' preloader--reduced' : ''
      }`}
    >
      {/* Background, expanding glow, and radial dark wipe */}
      <div className="preloader__stage" aria-hidden="true">
        <div className="preloader__glow-wrap">
          <div className="preloader__glow" />
        </div>
        <div className={supportsAtProperty ? 'preloader__radial-fade' : 'preloader__radial-fade--fallback'} />
      </div>

      {/* Centered 180px frosted-glass circle with rotating 3px gradient ring & 104px mascot */}
      <div className="preloader__badge">
        <div className="preloader__glass" aria-hidden="true" />
        <div className="preloader__ring" aria-hidden="true" />
        <img
          src={mascotSvg}
          alt="Flame Head"
          className="preloader__logo"
        />
      </div>
    </div>
  );
}
