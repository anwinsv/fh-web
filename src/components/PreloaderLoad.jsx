import { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import './PreloaderLoad.css';
import BlurText from './BlurText';
import FoldText from './FoldText';
import mascot from '../assets/images/fh_mascot.svg';

// Timings in ms — keep in sync with PreloaderLoad.css
const FOOT_REVEAL_MS = 1080; // Unfold <loading> and fade in 00% right after brand arrives
const LOAD_START_MS = 1400; // Wait until logo/title tilt in and <loading> fades in
const LOAD_DURATION_MS = 1150; // 00% -> 100% progress bar sweep
const HOLD_AFTER_100_MS = 150; // Brief beat at 100% before splitting
const SPLIT_DURATION_MS = 1080; // Brand rises to Header, line drops to Hero bottom, curtain clears
const REDUCED_UNMOUNT_MS = 300;

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const LOGO_TILT_FROM = {
  filter: 'blur(8px)',
  opacity: 0,
  rotateY: 55,
  x: 20,
  transformPerspective: 600,
};

const LOGO_TILT_TO = {
  filter: 'blur(0px)',
  opacity: 1,
  rotateY: 0,
  x: 0,
  transformPerspective: 600,
};

const LOGO_TILT_TRANSITION = {
  duration: 0.9,
  ease: [0.33, 1, 0.68, 1],
  x: { type: 'spring', visualDuration: 0.72, bounce: 0.3 },
  rotateY: { type: 'spring', visualDuration: 0.72, bounce: 0.3 },
};

/**
 * Preloader ("Load") — drop-in interchangeable with Preloader / PreloaderSplit / PreloaderRise.
 * Mirrors the exact { onHeroStart, onComplete } callback contract.
 */
export default function PreloaderLoad({ onHeroStart, onComplete }) {
  const [reduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
  const [splitting, setSplitting] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const lineRef = useRef(null);
  const pctRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (reduced) {
      onHeroStart?.();
      const doneTimer = window.setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        onComplete?.();
      }, REDUCED_UNMOUNT_MS);
      return () => {
        window.clearTimeout(doneTimer);
        document.body.style.overflow = prevOverflow;
      };
    }

    let rafId = 0;
    let revealTimer = 0;
    let holdTimer = 0;
    let heroTimer = 0;
    let doneTimer = 0;
    let startTime = 0;

    revealTimer = window.setTimeout(() => setShowLoading(true), FOOT_REVEAL_MS);

    const tick = (now) => {
      if (!startTime) startTime = now;
      const elapsed = Math.max(0, now - startTime - LOAD_START_MS);
      const raw = Math.min(1, elapsed / LOAD_DURATION_MS);
      const eased = easeInOutCubic(raw);

      if (lineRef.current) {
        lineRef.current.style.transform = `scaleX(${eased})`;
      }
      if (pctRef.current) {
        const pct = Math.round(eased * 100);
        pctRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
      }

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        holdTimer = window.setTimeout(() => {
          setSplitting(true);
          heroTimer = window.setTimeout(() => onHeroStart?.(), 60);
          doneTimer = window.setTimeout(() => {
            document.body.style.overflow = prevOverflow;
            onComplete?.();
          }, SPLIT_DURATION_MS);
        }, HOLD_AFTER_100_MS);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(revealTimer);
      window.clearTimeout(holdTimer);
      window.clearTimeout(heroTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onHeroStart, onComplete, reduced]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`pl-load-root${splitting ? ' is-split' : ''}${reduced ? ' pl-load-reduced' : ''}`}
        role="status"
        aria-live="polite"
        aria-label="Loading"
      >
        <div className="pl-load-bg" aria-hidden="true" />

        {/* Top Brand Group -> logo + title tilt in, then rise to Header */}
        <div className="pl-load-brand" aria-hidden="true">
          <motion.img
            className="pl-load-logo"
            src={mascot}
            alt=""
            initial={LOGO_TILT_FROM}
            animate={LOGO_TILT_TO}
            transition={LOGO_TILT_TRANSITION}
            style={{ originX: 1, originY: 0.5, willChange: 'transform, filter, opacity' }}
          />
          <BlurText
            text="FLAME HEAD"
            effect="tilt"
            animateBy="letters"
            direction="right"
            staggerFrom="start"
            trigger="view"
            initialDelay={60}
            delay={40}
            stepDuration={0.45}
            blur={8}
            distance={40}
            fromColor="#fb8323"
            className="pl-load-wordmark"
            as="span"
            style={{ display: 'inline-flex', flexWrap: 'nowrap' }}
          />
        </div>

        {/* Bottom Progress Line & Counter -> fades in after brand, runs 00%->100%, then drops to Hero bottom */}
        <div className="pl-load-foot" aria-hidden="true">
          <div className="wrap w-full">
            <div ref={lineRef} className="pl-load-line" />
            <div className="pl-load-lab">
              <b ref={pctRef} className="pl-load-pct">00%</b>
              {showLoading && (
                <FoldText
                  text="<loading>"
                  foldStyle="paper"
                  splitBy="char"
                  hinge="left"
                  trigger="mount"
                  foldAngle={92}
                  duration={0.65}
                  stagger={0.045}
                  staggerFrom="start"
                  ease="power3.out"
                  loopDelay={1.4}
                  hoverRefold={false}
                  refoldRadius={140}
                  refoldAngle={45}
                  perspective={700}
                  creaseShading={0.55}
                  fontSize="15px"
                  fontWeight={400}
                  color="var(--ink)"
                  className="pl-load-text"
                  style={{
                    fontFamily: 'var(--label)',
                    lineHeight: 1.55,
                    letterSpacing: '0em',
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
