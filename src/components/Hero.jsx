import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Aurora from './Aurora';
import RadialRevealButton from './originkit/ui/radial-reveal-button';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const AURORA_STOPS = ['#fda83a', '#e5372a', '#f36f21'];

const clamp01 = (v) => Math.min(1, Math.max(0, v));

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

/**
 * Lightweight 2D canvas vector-grid with continuous ambient drift
 * and velocity-based cursor repulsion (pauses off-screen and under reduced motion).
 */
function HeroVectorGrid({ lineColor = 'rgba(20, 20, 20, 0.2)', breaks = 2 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    const xGap = 32;
    const breakScale = breaks > 1 ? 10 : 0;
    let width = 0;
    let height = 0;
    let columns = [];
    let rafId = 0;
    let inView = true;

    const pointer = { x: -9999, y: -9999, vs: 0, angle: 0, lastX: 0, lastY: 0, active: false };

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.ceil(width / xGap) + 4;
      const startX = -xGap * 2;
      columns = [];
      for (let i = 0; i < count; i += 1) {
        const baseX = startX + i * xGap;
        const pts = [];
        for (let j = 0; j <= breaks; j += 1) {
          const baseY = (j / breaks) * height;
          const kink = j % 2 === 1 ? breakScale : -breakScale * 0.5;
          pts.push({ baseX: baseX + kink, baseY, ox: 0, oy: 0, vx: 0, vy: 0 });
        }
        columns.push(pts);
      }
    };

    const draw = (time) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.beginPath();

      const radius = Math.max(Math.hypot(width, height) * 0.12, pointer.vs * 1.4, 96);

      for (let i = 0; i < columns.length; i += 1) {
        const pts = columns[i];
        for (let j = 0; j < pts.length; j += 1) {
          const p = pts[j];
          const waveX = reduced ? 0 : 12 * Math.cos(0.0022 * (p.baseX + time * 0.032));
          const waveY = reduced ? 0 : 6 * Math.sin(0.0018 * (p.baseY + time * 0.02));

          if (!reduced && pointer.active && pointer.vs > 0.5) {
            const dx = p.baseX + waveX - pointer.x;
            const dy = p.baseY + waveY - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius) {
              const force = (1 - dist / radius) * Math.min(pointer.vs, 65) * 0.08;
              p.vx += Math.cos(pointer.angle) * force;
              p.vy += Math.sin(pointer.angle) * force;
            }
          }

          // Spring return + velocity damping
          p.vx += (0 - p.ox) * 0.022;
          p.vy += (0 - p.oy) * 0.022;
          p.vx *= 0.85;
          p.vy *= 0.85;
          p.ox = Math.max(-72, Math.min(72, p.ox + p.vx));
          p.oy = Math.max(-72, Math.min(72, p.oy + p.vy));

          const x = p.baseX + waveX + p.ox;
          const y = p.baseY + waveY + p.oy;
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
      pointer.vs *= 0.9;
    };

    const tick = (time) => {
      if (inView) draw(time);
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (pointer.active) {
        const dx = nx - pointer.lastX;
        const dy = ny - pointer.lastY;
        pointer.vs = Math.hypot(dx, dy);
        pointer.angle = Math.atan2(dy, dx);
      }
      pointer.lastX = nx;
      pointer.lastY = ny;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    buildGrid();
    draw(0);

    const ro = new ResizeObserver(() => {
      buildGrid();
      if (reduced) draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    if (!reduced) {
      window.addEventListener('mousemove', onMove, { passive: true });
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('mousemove', onMove);
    };
  }, [lineColor, breaks]);

  return <canvas ref={canvasRef} className="hero-vector-grid" aria-hidden="true" />;
}

function HeroCTAs() {
  return (
    <>
      <RadialRevealButton
        label="View our works"
        link="#showcase"
        newTab={false}
        padding="11px 18px"
        rounded={100}
        border={{ borderWidth: 0, borderStyle: 'none', borderColor: 'transparent' }}
        colors={{
          fill: '#E5372A',
          textColor: '#FFF4E8',
          hoverFill: '#FDA83A',
          hoverTextColor: '#141414',
        }}
        font={{
          fontFamily: 'var(--label)',
          fontSize: 13,
          fontWeight: 500,
          letterSpacing: '0.02em',
          lineHeight: 1,
          textAlign: 'center',
        }}
        style={{
          minHeight: 36,
          boxShadow: '0 6px 20px rgba(238, 58, 42, 0.3)',
        }}
      />
      <RadialRevealButton
        label="Kickstart your idea"
        link="#contact"
        newTab={false}
        padding="10px 18px"
        rounded={100}
        border={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(255, 244, 232, 0.8)' }}
        colors={{
          fill: 'rgba(20, 20, 20, 0.84)',
          textColor: '#FFF4E8',
          hoverFill: '#FFF4E8',
          hoverTextColor: '#141414',
        }}
        font={{
          fontFamily: 'var(--label)',
          fontSize: 13,
          fontWeight: 500,
          letterSpacing: '0.02em',
          lineHeight: 1,
          textAlign: 'center',
        }}
        style={{ minHeight: 36, backdropFilter: 'blur(8px)' }}
      />
    </>
  );
}

function HeadlineClone({ line1Color, line2Color, className = '' }) {
  return (
    <div className="hero-headline-slot">
      <div className={`hero-title disp ${className}`}>
        <span style={{ color: line1Color }}>One Spark Away From</span>
        <span style={{ color: line2Color }}>Extraordinary</span>
      </div>
    </div>
  );
}

export default function Hero({ ready = true, onClockToneChange }) {
  const stageRef = useRef(null);
  const isDesktop = useIsDesktop();
  const [ctasActive, setCtasActive] = useState(false);
  const [inSecondHero, setInSecondHero] = useState(false);
  const [auroraMounted, setAuroraMounted] = useState(false);
  const [auroraKey, setAuroraKey] = useState(0);
  const inSecondHeroRef = useRef(false);

  // Smoothly unmount Aurora shortly after leaving the 2nd hero so every re-entry replays its native intro
  useEffect(() => {
    if (inSecondHero) {
      setAuroraMounted(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setAuroraMounted(false), 280);
    return () => window.clearTimeout(timer);
  }, [inSecondHero]);

  // Switch Header clock ink to dark #141414 while it sits over the bright amber/orange stripes
  useEffect(() => {
    const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    onClockToneChange?.(isDesktop && !reduced);
    return () => onClockToneChange?.(false);
  }, [isDesktop, onClockToneChange]);

  // Sync entrance choreography with preloader handoff (`ready`)
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !isDesktop) return undefined;

    const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    if (reduced) {
      el.style.setProperty('--intro', '1');
      el.style.setProperty('--open', '1');
      el.style.setProperty('--open-amber', '1');
      el.style.setProperty('--open-orange', '1');
      el.style.setProperty('--reveal', '1');
      inSecondHeroRef.current = true;
      setInSecondHero(true);
      setCtasActive(true);
      onClockToneChange?.(false);
      return undefined;
    }

    if (!ready) {
      el.style.setProperty('--intro', '0');
      return undefined;
    }

    const introState = { v: 0 };
    const tween = gsap.to(introState, {
      v: 1,
      duration: 0.95,
      ease: 'power3.out',
      onUpdate: () => {
        el.style.setProperty('--intro', introState.v.toFixed(4));
      },
    });

    return () => {
      tween.kill();
    };
  }, [ready, isDesktop, onClockToneChange]);

  // Desktop scroll pin: Image 1 -> staggered layer pull into Image 2 -> brief hold -> Introduction glide
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !isDesktop) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const parallax = { x: 0, y: 0 };
      const applyParallax = () => {
        el.style.setProperty('--mouse-x', parallax.x.toFixed(4));
        el.style.setProperty('--mouse-y', parallax.y.toFixed(4));
      };

      const setMx = gsap.quickTo(parallax, 'x', {
        duration: 0.65,
        ease: 'power3.out',
        onUpdate: applyParallax,
      });
      const setMy = gsap.quickTo(parallax, 'y', {
        duration: 0.65,
        ease: 'power3.out',
        onUpdate: applyParallax,
      });

      const onMouseMove = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        setMx(Math.max(-1, Math.min(1, nx)));
        setMy(Math.max(-1, Math.min(1, ny)));
      };

      window.addEventListener('mousemove', onMouseMove, { passive: true });

      // Total pin runway = 180vh (Introduction has margin-top: -100vh on desktop):
      //   0..55vh   (p 0.000..0.306): Black slab + staggered stripes pull cleanly into Image 2
      //   55..80vh  (p 0.306..0.444): Brief calm hold on Image 2 with settled headline/lead/CTAs
      //   80..180vh (p 0.444..1.000): Real 01 <introduction> glides straight over Image 2
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: '+=180%',
        pin: true,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const open = clamp01(p / 0.306);
          const openAmber = Math.pow(open, 1.15);
          const openOrange = Math.pow(open, 1.3);
          const reveal = clamp01((open - 0.38) / 0.56);

          el.style.setProperty('--open', open.toFixed(4));
          el.style.setProperty('--open-amber', openAmber.toFixed(4));
          el.style.setProperty('--open-orange', openOrange.toFixed(4));
          el.style.setProperty('--reveal', reveal.toFixed(4));

          const clockShouldBeDark = open < 0.18;
          onClockToneChange?.(clockShouldBeDark);

          const shouldActivateCtas = reveal >= 0.25;
          setCtasActive((prev) => (prev === shouldActivateCtas ? prev : shouldActivateCtas));

          // Hysteresis: start Aurora intro early (open >= 0.72) so it blooms before users scroll past
          const wasIn = inSecondHeroRef.current;
          const nowIn = wasIn
            ? open >= 0.6 && p < 0.99
            : open >= 0.72 && p < 0.92;
          if (nowIn !== wasIn) {
            inSecondHeroRef.current = nowIn;
            if (nowIn) setAuroraKey((k) => k + 1);
            setInSecondHero(nowIn);
          }
        },
      });

      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        st.kill();
        el.style.setProperty('--open', '0');
        el.style.setProperty('--open-amber', '0');
        el.style.setProperty('--open-orange', '0');
        el.style.setProperty('--reveal', '0');
        el.style.setProperty('--mouse-x', '0');
        el.style.setProperty('--mouse-y', '0');
        inSecondHeroRef.current = false;
        setCtasActive(false);
        setInSecondHero(false);
        setAuroraMounted(false);
        onClockToneChange?.(true);
      };
    });

    return () => mm.revert();
  }, [isDesktop, onClockToneChange]);

  const base = import.meta.env.BASE_URL;
  const webmSrc = `${base}hero-bg.webm`;
  const mp4Src = `${base}hero-bg.mp4`;
  const posterSrc = `${base}hero-poster.jpg`;

  return (
    <section ref={stageRef} className="hero hero-stage" style={{ backgroundColor: '#141414' }}>
      {isDesktop ? (
        <>
          {/* Base looping fire video + unmasked fire-zone headline clone */}
          <video
            className="hero-bg-video"
            poster={posterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          >
            <source src={webmSrc} type="video/webm" />
            <source src={mp4Src} type="video/mp4" />
          </video>
          <div className="hero-video-scrim" aria-hidden="true" />
          <div className="hero-layer hero-layer--fire" aria-hidden="true">
            <HeadlineClone
              line1Color="#FFF4E8"
              line2Color="#FDA83A"
              className="hero-title--fire"
            />
          </div>

          {/* Layer 1: Ember Red (#E5372A) diagonal sheet (tucked safely behind Charcoal) */}
          <div className="hero-layer hero-layer--red" aria-hidden="true">
            <HeadlineClone line1Color="#141414" line2Color="#FFF4E8" />
          </div>

          {/* Layer 2: Warm Amber (#FDA83A) diagonal sheet */}
          <div className="hero-layer hero-layer--amber" aria-hidden="true">
            <HeadlineClone line1Color="#141414" line2Color="#E5372A" />
          </div>

          {/* Layer 3: Flame Orange (#F36F21) diagonal sheet + interactive 2D vector-grid canvas */}
          <div className="hero-layer hero-layer--orange" aria-hidden="true">
            <HeroVectorGrid lineColor="rgba(20, 20, 20, 0.2)" breaks={2} />
            <HeadlineClone line1Color="#141414" line2Color="#FFF4E8" />
          </div>

          {/* Layer 4: Charcoal (#141414) slab with WebGL Aurora (replays native intro on 2nd hero) */}
          <div className="hero-layer hero-layer--black">
            {auroraMounted && (
              <Aurora
                key={auroraKey}
                className={`hero-aurora${inSecondHero ? ' is-active' : ''}`}
                colorStops={AURORA_STOPS}
                amplitude={1.1}
                blend={0.4}
                height={0.42}
                speed={2.2}
                glow={0.3}
                scale={1.35}
                brightness={0.85}
                layers={2}
                direction="top"
                opacity={1}
                mouseInteraction
                intro
                introDuration={0.9}
                lightMode={false}
              />
            )}
            <div className="hero-headline-slot">
              <h1 className="hero-title disp">
                <span className="text-[#FFF4E8]">One Spark Away From</span>
                <span className="text-[#E5372A]">Extraordinary</span>
              </h1>
            </div>
          </div>

          {/* Foreground Image 2 content: Lead + CTAs + hairline + 00 <first_look> all reveal together */}
          <div className="hero-ui">
            <div className="hero-ui-wrap">
              <div
                className="hero-footer-group"
                aria-hidden={!ctasActive || undefined}
              >
                <div className="hero-bottom-row">
                  <p className="hero-lead text-balance">
                    Flame Head is a design studio from Kerala, India. We are your design solution for
                    brands, ideas and everything in between.
                  </p>

                  <div
                    className="hero-cta-group"
                    data-hidden={ctasActive ? 'false' : 'true'}
                  >
                    <HeroCTAs />
                  </div>
                </div>

                <div className="lab">
                  <div className="hero-lab-meta flex items-center gap-3">
                    <b>00</b>
                    <span>&lt;first_look&gt;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Mobile & Tablet (<1024px): Diagonal sandwich with triple-stripe ribbon */
        <div className="hero-mobile">
          <div className="hero-mobile-top-wrap">
            <div className="hero-mobile-stripe hero-mobile-stripe--orange" aria-hidden="true" />
            <div className="hero-mobile-stripe hero-mobile-stripe--amber" aria-hidden="true" />
            <div className="hero-mobile-stripe hero-mobile-stripe--red" aria-hidden="true" />
            <div className="hero-mobile-top">
              <HeroVectorGrid lineColor="rgba(229, 55, 42, 0.28)" breaks={1} />
              <h1 className="hero-mobile-title disp">
                <span>One Spark Away From</span>
                <span>Extraordinary</span>
              </h1>
            </div>
          </div>

          <div className="hero-mobile-media">
            <video
              className="hero-mobile-video"
              poster={posterSrc}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
            >
              <source src={webmSrc} type="video/webm" />
              <source src={mp4Src} type="video/mp4" />
            </video>
          </div>

          <div className="hero-mobile-bottom">
            <p className="hero-mobile-lead text-balance">
              Flame Head is a design studio from Kerala, India. We are your design solution for
              brands, ideas and everything in between.
            </p>
            <div className="hero-mobile-ctas">
              <HeroCTAs />
            </div>
            <div className="lab">
              <div className="flex items-center gap-3">
                <b>00</b>
                <span>&lt;first_look&gt;</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
