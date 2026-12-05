import React, { useState, useRef, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import RotatingText from './RotatingText';
import Particles from './Particles';

const services = [
  {
    num: '01',
    titleMain: 'Brand',
    titleAccent: 'Identity',
    desc: 'Give your brand a face worth remembering.',
    details: 'Complete brand positioning, visual identity systems, tone of voice, and cohesive brand storytelling.',
  },
  {
    num: '02',
    titleMain: 'Brand',
    titleAccent: 'Kit',
    desc: 'Everything your brand needs, ready to deploy.',
    details: 'Curated color palettes, typography pairings, social templates, and practical brand guidelines for your team.',
  },
  {
    num: '03',
    titleMain: 'Logo',
    titleAccent: 'Design',
    desc: 'A small mark that carries a big idea.',
    details: 'Custom logotypes, responsive icon marks, monograms, and timeless visual signatures built to scale.',
  },
  {
    num: '04',
    titleMain: 'Web UI',
    titleAccent: 'Design',
    desc: 'Digital spaces that feel as good as they look.',
    details: 'Thoughtful layouts, design systems, interactive prototypes, and high-craft interfaces for the modern web.',
  },
];

const serviceTitles = services.map((s) => `${s.titleMain} ${s.titleAccent}`);
const serviceDescs = services.map((s) => s.desc);
const serviceDetails = services.map((s) => s.details);

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const rotatingTextRef = useRef(null);
  const descRotatingRef = useRef(null);
  const detailsRotatingRef = useRef(null);

  // Keep subtitle and description synchronized with the active service title
  useEffect(() => {
    descRotatingRef.current?.jumpTo(activeIndex);
    detailsRotatingRef.current?.jumpTo(activeIndex);
  }, [activeIndex]);

  const handleTitleMouseEnter = () => {
    setIsPaused(true);
  };

  const handleTitleMouseLeave = () => {
    setIsPaused(false);
    // Immediately advance to the next service when leaving the paused title
    rotatingTextRef.current?.next();
  };

  const cur = services[activeIndex];

  return (
    <MotionConfig reducedMotion="user">
    <section
      id="services"
      className="serv light relative bg-[#FFF4E8] text-[#141414] min-h-screen md:min-h-[135vh] border-b border-[#141414]/20 select-none"
      style={{ backgroundColor: 'var(--ink)' }}
    >
      {/* Sticky Fullscreen Viewport so scrolling holds Services cleanly at 100vh without top/bottom bleed */}
      <div className="md:sticky md:top-0 relative min-h-screen w-full flex flex-col justify-between overflow-hidden">
        {/* Interactive Particles Background */}
        <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
          <Particles
            particleColors={["#fb8323", "#d71426", "#f36f21"]}
            particleCount={200}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
            glow={0.5}
            twinkle={0.3}
            moveParticlesOnHover
            hoverEffect="parallax"
          />
        </div>
        <div className="wrap relative z-10 flex flex-col justify-between flex-1 min-h-screen py-6 md:py-8 w-full">
        {/* Section Header */}
        <div className="lab pb-3 md:pb-4 border-b border-[#c9bfb4] flex flex-wrap justify-between items-baseline gap-4 font-mono text-sm">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#E5372A]">04</span>
            <span className="tracking-wider text-[#141414]">&lt;services&gt;</span>
          </div>
          <span
            className="sub text-[#141414] font-semibold text-lg sm:text-2xl"
            style={{ fontFamily: 'var(--text)' }}
          >
            Different sparks. Different directions.
          </span>
        </div>

        {/* Interactive Service Presentation Stage */}
        <div className="sv flex-1 flex flex-col justify-center py-6 md:py-10 my-auto">
          <div>
            {/* Active Service Number & Playback Status Icon */}
            <div className="flex items-center gap-3">
              <span className="n font-mono text-xl font-bold text-[#E5372A]">
                {cur.num}
              </span>
              <span
                className="inline-flex items-center justify-center"
                aria-label={isPaused ? 'Paused' : 'Playing'}
                title={isPaused ? 'Paused' : 'Playing'}
              >
                {isPaused ? (
                  <Pause className="w-4 h-4 fill-current text-[#E5372A]" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 fill-current text-[#7A7067]" aria-hidden="true" />
                )}
              </span>
            </div>

            {/* Service Headline with localized proximity hover pause zone */}
            <div
              className="inline-block max-w-full mt-4 px-6 py-5 -mx-6 -my-5"
              onMouseEnter={handleTitleMouseEnter}
              onMouseLeave={handleTitleMouseLeave}
            >
              <h2
                className="text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight text-[#141414] leading-none"
                style={{ fontFamily: 'var(--title)' }}
              >
                <RotatingText
                  ref={rotatingTextRef}
                  texts={serviceTitles}
                  effect="flip"
                  direction="up"
                  highlight={false}
                  highlightColor="#fb8323"
                  staggerFrom="first"
                  staggerDuration={0.035}
                  splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                  rotationInterval={2200}
                  auto={!isPaused}
                  onNext={setActiveIndex}
                  mainClassName="services-rotating-title"
                />
              </h2>
            </div>

            {/* Tagline & Extended Details synced with the same flip-up rotation effect */}
            <div
              className="mt-6 text-2xl sm:text-3xl text-[#141414] font-semibold max-w-3xl leading-snug tracking-[-0.02em]"
              style={{ fontFamily: 'var(--text)' }}
            >
              <RotatingText
                ref={descRotatingRef}
                texts={serviceDescs}
                effect="flip"
                direction="up"
                splitBy="words"
                staggerFrom="first"
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5"
                auto={false}
              />
            </div>
            <div
              className="mt-3 text-base sm:text-lg text-[#7A7067] max-w-2xl font-light"
              style={{ fontFamily: 'var(--text)' }}
            >
              <RotatingText
                ref={detailsRotatingRef}
                texts={serviceDetails}
                effect="flip"
                direction="up"
                splitBy="words"
                staggerFrom="first"
                staggerDuration={0.018}
                splitLevelClassName="overflow-hidden pb-0.5"
                auto={false}
              />
            </div>
          </div>

          {/* Interactive Navigation Pills for All 4 Services */}
          <div className="mt-12 flex flex-wrap gap-3">
            {services.map((s, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => rotatingTextRef.current?.jumpTo(idx)}
                  className={`relative overflow-hidden px-4 py-2 border rounded-full font-mono text-sm tracking-wider uppercase transition-colors duration-500 ease-in-out cursor-pointer ${
                    isActive
                      ? 'border-[#E5372A] text-[#FFF4E8]'
                      : 'border-[#c9bfb4] bg-transparent text-[#7A7067] hover:border-[#141414]'
                  }`}
                >
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                    className="absolute inset-0 bg-[#141414] rounded-full pointer-events-none"
                  />
                  <span className="relative z-10">
                    <span>{s.num}</span> {s.titleMain} {s.titleAccent}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Bar: Service Counter and CTA Button */}
        <div className="foot pt-5 md:pt-6 border-t border-[#c9bfb4] flex flex-wrap justify-between items-center gap-6">
          <p className="font-mono text-sm text-[#7A7067] max-w-lg">
            Four services, one spark. Each stays for a moment before the next takes over.
          </p>
          <a
            href="#showcase"
            className="btn btn-o"
            style={{ color: 'var(--canvas)', borderColor: 'var(--canvas)' }}
          >
            View all our works →
          </a>
        </div>
        </div>
      </div>
    </section>
    </MotionConfig>
  );
}
