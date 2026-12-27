import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TechText from './TechText';

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseTransition() {
  const cardRef = useRef(null);
  const textLayerRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const textLayer = textLayerRef.current;
    const caption = captionRef.current;
    if (!card) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      // Hovering title card glides up over pinned Process with subtle inner parallax
      const enterTl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: 'top bottom',
          end: 'top 15%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      enterTl
        .fromTo(
          caption,
          { y: 64, opacity: 0.3 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          textLayer,
          { y: 72 },
          { y: 0, ease: 'none' },
          0
        );

      return () => enterTl.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="showcase-cover"
      ref={cardRef}
      className="showcase-cover-card relative z-[11] min-h-[80vh] md:h-[80vh] w-full flex flex-col justify-between overflow-hidden bg-[#FDA83A] text-[#141414] px-[var(--px)] pt-8 md:pt-10 pb-2 shadow-[0_-28px_80px_rgba(0,0,0,0.52)]"
    >
      {/* Background layer ready for interactive background element */}
      <div
        id="showcase-interactive-bg"
        className="absolute inset-0 pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Full Yellow-Page Interactive TechText Canvas */}
      <div ref={textLayerRef} className="absolute inset-0 w-full h-full z-10 will-change-transform">
        <TechText
          text="Showcase"
          fontFamily="LT Wave UI"
          fontWeight={700}
          fontSize={150}
          letterSpacing={-0.03}
          align="left"
          verticalAlign="bottom"
          paddingBottom={32}
          margin="gutter"
          color="#e5372a"
          accentColor="#141414"
          reveal="letter"
          dashLength={4}
          dashGap={2}
          specks={15}
          intro="metrics"
          introDuration={1.5}
          clickKick
          draggable
          guides={false}
          sweep
        />
      </div>

      {/* Top Area: Right-aligned 2-line statement (non-blocking so full yellow canvas is interactive) */}
      <div
        ref={captionRef}
        className="relative z-20 w-full flex justify-end pt-1 md:pt-2 pointer-events-none will-change-transform"
      >
        <p
          className="text-right text-[#141414] font-normal leading-[1.35] max-w-2xl"
          style={{
            fontFamily: 'var(--text)',
            fontSize: 'clamp(18px, 1.8vw, 26px)',
            letterSpacing: '-0.01em',
          }}
        >
          <span className="block">A few ideas that made it out of the</span>
          <span className="block">sketchbook and into the world through us</span>
        </p>
      </div>
    </section>
  );
}
