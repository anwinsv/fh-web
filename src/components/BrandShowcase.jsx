import React, { useState } from 'react';
import brandBg from '../assets/images/brand_showcase_bg.jpg';
import RadialRevealButton from './originkit/ui/radial-reveal-button';

const brands = [
  {
    id: 0,
    num: '01',
    code: 'Brand A',
    name: 'Kallada Artisan Brews',
    category: 'Brand Identity & Packaging',
    desc: 'Crafted visual narrative and tactile packaging system for small-batch single-origin roasters.',
  },
  {
    id: 1,
    num: '02',
    code: 'Brand B',
    name: 'Vyali Mobility',
    category: 'Digital Product & Interface',
    desc: 'Full-spectrum design system and mobile interface for next-gen electric fleet telematics.',
  },
  {
    id: 2,
    num: '03',
    code: 'Brand C',
    name: 'Ember Atelier',
    category: 'Spatial Design & Identity',
    desc: 'Exhibition identity, typography and spatial signage for an architectural craft studio.',
  },
  {
    id: 3,
    num: '04',
    code: 'Brand D',
    name: 'Malabar Pulse',
    category: 'Editorial & Campaign',
    desc: 'Editorial design, custom typographic marks, and publication for cultural retrospectives.',
  },
];

export default function BrandShowcase() {
  const [selectedBrand, setSelectedBrand] = useState(0);
  const cur = brands[selectedBrand];

  return (
    <section
      id="showcase"
      className="relative min-h-screen md:min-h-[135vh] bg-[#141414] text-[#FFF4E8] border-b border-[#FFF4E8]/20"
    >
      {/* Sticky Fullscreen Viewport so scrolling holds Showcase cleanly at 100vh without top/bottom bleed */}
      <div className="md:sticky md:top-0 relative min-h-screen w-full flex flex-col justify-between overflow-hidden">
        {/* Background with Dark Texture & Accent Glow */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 transition-transform duration-700 ease-out"
          style={{
            backgroundImage: `url(${brandBg})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/90 via-[#141414]/75 to-[#141414] pointer-events-none" />

        {/* Main Content Area — matches Introduction section full-screen sizing */}
        <div className="wrap relative z-10 w-full flex-1 min-h-screen py-6 md:py-8 flex flex-col justify-between">
        {/* Top Bar: Section Tag & Brand Index Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-4 md:pb-6 border-b border-[#FFF4E8]/20">
          <div className="flex items-center gap-3 font-mono text-xs text-[#827970]">
            <span className="font-bold text-[#E5372A]">03</span>
            <span className="tracking-wider">&lt;show_case&gt;</span>
          </div>

          {/* Interactive Index Pills */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
            {brands.map((b, i) => {
              const isActive = i === selectedBrand;
              return (
                <RadialRevealButton
                  key={b.num}
                  label={`${b.num} /${b.code}`}
                  revealed={isActive}
                  onClick={() => setSelectedBrand(i)}
                  padding="6px 12px"
                  rounded={100}
                  border={{
                    borderWidth: 1,
                    borderStyle: 'solid',
                    borderColor: isActive ? '#FDA83A' : '#2A2522',
                  }}
                  colors={{
                    fill: 'transparent',
                    textColor: '#827970',
                    hoverFill: '#2A2522',
                    hoverTextColor: '#FFF4E8',
                  }}
                  font={{
                    fontFamily: 'var(--label)',
                    fontSize: 14,
                    fontWeight: 400,
                    lineHeight: 1.4,
                    textAlign: 'center',
                  }}
                  style={{
                    transition: 'border-color 200ms ease, transform 200ms ease',
                    transform: isActive ? 'translateX(4px)' : 'none',
                  }}
                  renderLabel={(isHoverFace) => (
                    <span className="inline-flex items-center gap-2">
                      <span className={isActive || isHoverFace ? 'text-[#FDA83A] font-bold' : ''}>
                        {b.num}
                      </span>
                      <span>/{b.code}</span>
                    </span>
                  )}
                />
              );
            })}
          </div>
        </div>

        {/* Dynamic Project Presentation Card */}
        <div className="my-auto py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end transition-opacity duration-300">
          {/* Left Column: Project Name & Description - Using LT Wave (var(--text)) as in Claude HTML */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FDA83A]">
              Featured Case Study · 0{selectedBrand + 1}
            </span>
            <h3
              className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-[#FFF4E8]"
              style={{ fontFamily: 'var(--text)' }}
            >
              {cur.name}
            </h3>
            <p
              className="max-w-2xl text-lg sm:text-xl text-[#C2B8AD] leading-relaxed"
              style={{ fontFamily: 'var(--text)' }}
            >
              {cur.desc}
            </p>
          </div>

          {/* Right Column: Category & Explore CTA */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-6">
            <div className="text-left lg:text-right font-mono text-sm text-[#C2B8AD]">
              <span className="block text-xs uppercase text-[#827970]">
                Project Scope
              </span>
              <span className="text-[#FFF4E8] font-mono">{cur.category}</span>
            </div>

            {/* Explore Button with Radial Reveal hover effect */}
            <RadialRevealButton
              label="Explore Project"
              link="#contact"
              newTab={false}
              addIcon
              icon={{
                type: 'symbol',
                symbol: '↗',
                side: 'right',
                size: 16,
                color: '#FFF4E8',
                hoverColor: '#FFF4E8',
              }}
              gap={12}
              padding="19px 32px"
              rounded={100}
              border={{ borderWidth: 1, borderStyle: 'solid', borderColor: '#E5372A' }}
              colors={{
                fill: 'transparent',
                textColor: '#FFF4E8',
                hoverFill: '#E5372A',
                hoverTextColor: '#FFF4E8',
              }}
              font={{
                fontFamily: 'var(--label)',
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: '0.05em',
                lineHeight: 1,
                textTransform: 'uppercase',
                textAlign: 'center',
              }}
              style={{ minHeight: 56 }}
            />
          </div>
        </div>

        {/* Bottom Framing Metadata */}
        <div className="pt-6 border-t border-[#FFF4E8]/20 flex justify-between items-center font-mono text-xs text-[#827970]">
          <span>Brand Showcase Interactive Portfolio</span>
          <span>Switch index to cycle cases</span>
        </div>
        </div>
      </div>
    </section>
  );
}
