import React, { useState, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';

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

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle through services with snappier duration (3.2s) & pause on mouse hover
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 3200);

    return () => clearInterval(interval);
  }, [isPaused]);

  const cur = services[activeIndex];

  return (
    <section
      id="services"
      className="serv light relative bg-[#FFF4E8] text-[#141414] min-h-screen md:min-h-[135vh] border-b border-[#141414]/20 select-none"
    >
      {/* Sticky Fullscreen Viewport so scrolling holds Services cleanly at 100vh without top/bottom bleed */}
      <div className="md:sticky md:top-0 min-h-screen w-full flex flex-col justify-between">
        <div className="wrap flex flex-col justify-between flex-1 min-h-screen py-6 md:py-8 w-full">
        {/* Section Header */}
        <div className="lab pb-3 md:pb-4 border-b border-[#c9bfb4] flex flex-wrap justify-between items-baseline gap-4 font-mono text-sm">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#E5372A]">04</span>
            <span className="uppercase tracking-wider text-[#141414]">&lt;services&gt;</span>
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
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <h2
                className="text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight text-[#141414] leading-none"
                style={{ fontFamily: 'var(--title)' }}
              >
                {cur.titleMain}{' '}
                <em className="not-italic text-[#E5372A]">{cur.titleAccent}</em>
              </h2>
            </div>

            {/* Tagline & Extended Details */}
            <p
              className="mt-6 text-2xl sm:text-3xl text-[#141414] font-semibold max-w-3xl leading-snug tracking-[-0.02em]"
              style={{ fontFamily: 'var(--text)' }}
            >
              {cur.desc}
            </p>
            <p
              className="mt-3 text-base sm:text-lg text-[#7A7067] max-w-2xl font-light"
              style={{ fontFamily: 'var(--text)' }}
            >
              {cur.details}
            </p>
          </div>

          {/* Interactive Navigation Pills for All 4 Services */}
          <div className="mt-12 flex flex-wrap gap-3">
            {services.map((s, idx) => (
              <button
                key={s.num}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2 border rounded-full font-mono text-sm tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                  idx === activeIndex
                    ? 'border-[#E5372A] bg-[#141414] text-[#FFF4E8]'
                    : 'border-[#c9bfb4] bg-transparent text-[#7A7067] hover:border-[#141414]'
                }`}
              >
                <span>{s.num}</span> {s.titleMain} {s.titleAccent}
              </button>
            ))}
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
  );
}
