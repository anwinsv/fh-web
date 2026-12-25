import React from 'react';
import RadialRevealButton from './originkit/ui/radial-reveal-button';

export default function Hero({ ready = true }) {
  void ready;

  return (
    <section
      className="hero relative overflow-hidden bg-[#141414]"
      style={{ backgroundColor: '#141414' }}
    >
      {/* Looping fire video layered over #141414 base */}
      <video
        className="hero-bg-video pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        src={`${import.meta.env.BASE_URL}hero-bg.mp4`}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <div className="wrap relative z-10">
        {/* Centered Display Headline */}
        <div className="flex flex-1 items-center justify-center w-full py-10 md:py-12">
          <h1 className="disp text-center">
            <span className="block text-[#FFF4E8]">One Spark Away From</span>
            <span className="block text-[#E5372A]">Extraordinary</span>
          </h1>
        </div>

        {/* Bottom Content Row: Studio Lead Left / CTA Buttons Right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 w-full pb-4 md:pb-5">
          <p className="lead max-w-[620px] text-[#FFF4E8] text-left text-balance">
            Flame Head is a design studio from Kerala, India. We are your{' '}
            <br className="hidden lg:inline" />
            design solution for brands, ideas and everything in between.
          </p>

          <div className="cta flex flex-wrap items-center gap-3 md:justify-end shrink-0">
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
                fill: 'transparent',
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
              style={{ minHeight: 36 }}
            />
          </div>
        </div>

        {/* Section Identifier Tag */}
        <div className="lab">
          <div className="flex items-center gap-3">
            <b>00</b>
            <span>&lt;first_look&gt;</span>
          </div>
        </div>
      </div>
    </section>
  );
}
