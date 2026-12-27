import React, { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RadialRevealButton from './originkit/ui/radial-reveal-button';
import wachiniHero from '../assets/images/wachini-hero.jpg';
import './BrandShowcase.css';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = [
  { key: 'all', label: 'all showcase' },
  { key: 'identity', label: 'brand identity' },
  { key: 'digital', label: 'digital product' },
  { key: 'spatial', label: 'spatial design' },
  { key: 'editorial', label: 'editorial & campaign' },
];

// Real project photography can be dropped directly into `image` and `gallery` per entry
const PROJECTS = [
  {
    id: 0,
    num: '01',
    name: 'Wachini',
    category: 'Brand Identity & Collateral',
    disciplines: 'brand identity, brand collateral, pitch deck',
    role: 'Brand identity, Brand collateral, Pitch deck',
    status: 'Completed',
    location: 'E-mobility Startup',
    year: '2023',
    filterKey: 'identity',
    desc: 'A full rebrand, custom geometric identity, and investor pitch deck crafted in one month for an electric bicycle startup built for speed.',
    href: '#contact',
    image: wachiniHero,
    imageFit: 'contain',
    imagePosition: '50% 50%',
    imageBackdrop: 'linear-gradient(180deg, #050505 0%, #090909 55%, #161514 78%, #040404 92%, #030303 100%)',
    surface: 'radial-gradient(circle at 22% 28%, rgba(243, 111, 33, 0.34) 0%, rgba(20, 20, 20, 0) 54%), linear-gradient(135deg, #161616 0%, #0d0d0d 62%, #291410 100%)',
    swatches: [
      { image: wachiniHero, imagePosition: '50% 45%' },
      'linear-gradient(135deg, #0d0d0d 0%, #1c1c1e 100%)',
      'linear-gradient(135deg, #E5372A 0%, #3a120f 100%)',
      'linear-gradient(135deg, #FDA83A 0%, #4d2e0b 100%)',
      'linear-gradient(135deg, #232326 0%, #111112 100%)',
    ],
    caseStudy: {
      tagline: 'Future. Now.',
      subtitle: 'Rebranding an electric cycle startup into a bold, unmistakable mobility brand.',
      meta: [
        { label: 'Role', value: 'Brand Identity, Visual Direction, Pitch Deck Design & Asset Compositing' },
        { label: 'Scope', value: 'Rebrand · Logo System · Color System · Custom Iconography · 18-Slide Pitch Deck · Product Photo Rebranding' },
        { label: 'Year', value: '2023' },
        { label: 'Timeline', value: '1 Month' },
        { label: 'Outcome', value: 'Launched 2 electric cycle models; later acquired by a larger company' },
      ],
      spark: [
        "Before it was Wachini, the startup had a different name — and a look that didn't match its ambition. With a clear vision and product direction already on the table, they needed a fresh identity and a pitch deck that could walk into a room, hold attention, and make their electric cycles look as fast and modern as they were built to be.",
        'We had one month to rethink the brand from the ground up, give it a visual signature people would remember, and package the entire story into a sharp, cohesive deck.',
      ],
      sections: [
        {
          step: '01',
          phase: '/Discover',
          title: 'Finding the Pulse Behind the Name',
          paragraphs: [
            'The founders coined the name Wachini — inspired by East African safari radio slang for a cheetah.',
            'That single reference immediately gave the brand a clear physical feeling: low, poised, fast, and built to slice through silence. Instead of leaning into predictable "green eco-tech" clichés, the brief pointed somewhere sharper — electric mobility with the stance and energy of a performance machine.',
          ],
        },
        {
          step: '02',
          phase: '/Explore',
          title: 'Turning Speed Into a System',
          intro: 'Two visual questions drove the exploration:',
          numbered: [
            {
              lead: 'How do you make a cheetah feel engineered, not illustrated?',
              body: 'Soft curves felt too organic; aggressive sports-mascot lines felt dated. The answer was faceted, angular geometry — crisp cuts that mirror the silhouette of a modern aluminium and carbon bike frame.',
            },
            {
              lead: 'How do you present electric cycles so they look bold inside a dark pitch deck?',
              body: "The deck couldn't feel like a polite startup template. Leaning heavily into matte black backgrounds and high-voltage red accents turned every slide into a stage for the bikes — moody, high-contrast, and unapologetically sporty.",
            },
          ],
          colorNote: 'Two distinct colorways emerged from the same core mark:',
          colorways: [
            {
              name: 'Primary — Stealth Black & Taillight Red',
              body: "Red sits at the very tip of the cheetah's tail — a nod to an EV tail lamp leaving a sharp light trail in the dark. The same red carries across the forward-leaning W in the wordmark and into NOW. of the tagline.",
              colors: ['#0D0D0D', '#E5372A'],
            },
            {
              name: 'Alternate — Cheetah Coat Amber',
              body: "Inspired directly by the warmth of a cheetah's coat, giving the identity a high-energy secondary palette without losing sharpness.",
              colors: ['#FDA83A', '#141414'],
            },
          ],
        },
        {
          step: '03',
          phase: '/Create',
          title: 'Craft in the Details',
          subsections: [
            {
              title: 'The Mark & Hidden "W"',
              paragraphs: [
                'Every line in the leaping cheetah pulls double duty. Tucked into the negative space between the torso and legs sits a clean, angular "W" — subtle enough that you catch it on a second look, structural enough that it anchors the whole silhouette.',
                'Paired with the italicized WACHINI wordmark and tracked-out FUTURE. NOW. tagline, the logo scales cleanly from tiny frame decals to full-bleed presentation covers.',
              ],
            },
            {
              title: 'The Pitch Deck',
              paragraphs: [
                'Across 18 slides, the visual language stays razor-tight while subtly shifting to fit the two distinct products:',
              ],
              bullets: [
                {
                  lead: 'N1 — Road Bike',
                  body: 'Built for speed and agility, set in forward-leaning italic typography, paired with speed chevrons and oversized translucent N1 watermarks behind the bike frames.',
                },
                {
                  lead: 'N2 — City Bike',
                  body: 'Built for everyday comfort and control, grounded in upright bold typography, framed with subtle skyline accents and clean structural linework.',
                },
                {
                  lead: 'Wachiniverse Ecosystem',
                  body: 'Six custom line-art icons — bridging taillight red into cheetah-coat amber — orbit the mark inside concentric diamond frames to visually unify every branch of the wider vision (cycles, wearables, apps, gym, merch, and energy drink).',
                },
              ],
            },
          ],
        },
        {
          step: '04',
          phase: '/Refine',
          title: 'Rebranding the Real World (and Rolling With Revisions)',
          intro: 'Design rarely sits still while a startup is sharpening its story. Two practical challenges shaped the final stretch:',
          bullets: [
            {
              lead: 'Swapping out the old brand on existing photos',
              body: "The product photography arrived carrying the startup's previous branding. Each frame was carefully cleaned up and re-branded with the new Wachini mark so every color variant — road, city, and future concept — looked factory-finished and shot for the new identity from day one.",
            },
            {
              lead: 'Shifting specs and model names',
              body: 'Throughout the month, numbers and model names evolved more than once — including swapping the N1 and N2 designations as the lineup settled. Because the identity and slide grid were built modularly from the start, every update snapped into place cleanly without losing visual rhythm or momentum.',
            },
          ],
        },
      ],
      outcome: [
        'Everything — full rebrand, identity system, product photo rebranding, custom iconography, and the final 18-slide pitch deck — came together in one month.',
        'Wachini went on to launch two electric cycle models into the market and was later acquired by a larger company.',
      ],
    },
  },
  {
    id: 1,
    num: '02',
    name: 'Vyali Mobility',
    category: 'Digital Product & Interface',
    disciplines: 'digital product, interface',
    role: 'Digital product, Interface',
    status: 'Concept',
    location: 'Kerala, India',
    year: '2026',
    filterKey: 'digital',
    desc: 'Full-spectrum design system and mobile interface for next-gen electric fleet telematics.',
    href: '#contact',
    image: null,
    surface: 'radial-gradient(circle at 78% 24%, rgba(229, 55, 42, 0.32) 0%, rgba(20, 20, 20, 0) 52%), linear-gradient(135deg, #1b1d1e 0%, #171717 60%, #261b18 100%)',
    swatches: [
      'linear-gradient(135deg, #1f2224 0%, #141414 100%)',
      'linear-gradient(135deg, #2c2420 0%, #E5372A 100%)',
      'linear-gradient(135deg, #181a1c 0%, #3a231c 100%)',
      'linear-gradient(135deg, #F36F21 0%, #241916 100%)',
      'linear-gradient(135deg, #262220 0%, #161515 100%)',
    ],
  },
  {
    id: 2,
    num: '03',
    name: 'Ember Atelier',
    category: 'Spatial Design & Identity',
    disciplines: 'spatial design, identity',
    role: 'Spatial design, Identity',
    status: 'Concept',
    location: 'Kerala, India',
    year: '2025',
    filterKey: 'spatial',
    desc: 'Exhibition identity, typography and spatial signage for an architectural craft studio.',
    href: '#contact',
    image: null,
    surface: 'radial-gradient(circle at 50% 78%, rgba(243, 111, 33, 0.28) 0%, rgba(20, 20, 20, 0) 58%), linear-gradient(135deg, #26211e 0%, #191716 55%, #2b1d18 100%)',
    swatches: [
      'linear-gradient(135deg, #322822 0%, #1a1716 100%)',
      'linear-gradient(135deg, #F36F21 0%, #2b1d16 100%)',
      'linear-gradient(135deg, #1c1917 0%, #442117 100%)',
      'linear-gradient(135deg, #E5372A 0%, #1c1615 100%)',
      'linear-gradient(135deg, #2d2520 0%, #181514 100%)',
    ],
  },
  {
    id: 3,
    num: '04',
    name: 'Malabar Pulse',
    category: 'Editorial & Campaign',
    disciplines: 'editorial, campaign',
    role: 'Editorial, Campaign',
    status: 'Concept',
    location: 'Kerala, India',
    year: '2025',
    filterKey: 'editorial',
    desc: 'Editorial design, custom typographic marks, and publication for cultural retrospectives.',
    href: '#contact',
    image: null,
    surface: 'radial-gradient(circle at 30% 65%, rgba(229, 55, 42, 0.3) 0%, rgba(20, 20, 20, 0) 56%), linear-gradient(135deg, #231917 0%, #161515 55%, #311d15 100%)',
    swatches: [
      'linear-gradient(135deg, #381e1a 0%, #181515 100%)',
      'linear-gradient(135deg, #261e1b 0%, #F36F21 100%)',
      'linear-gradient(135deg, #E5372A 0%, #2b1815 100%)',
      'linear-gradient(135deg, #1d1a19 0%, #3d241b 100%)',
      'linear-gradient(135deg, #4b2318 0%, #171515 100%)',
    ],
  },
];

export default function BrandShowcase() {
  const [viewMode, setViewMode] = useState('grid');
  const [activeFilter, setActiveFilter] = useState('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const gridRef = useRef(null);
  const cursorRef = useRef(null);

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.filterKey === activeFilter),
    [activeFilter]
  );

  const currentFilterLabel =
    FILTERS.find((f) => f.key === activeFilter)?.label || 'all showcase';

  // dhk.co.za-style live viewport-relative strip expansion (avoids static offset drift on rows 3+)
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || viewMode !== 'grid') return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const rows = Array.from(grid.querySelectorAll('.fh-sc-row'));
      if (!rows.length) return undefined;

      const minH = 112;
      let rafId = 0;

      const update = () => {
        rafId = 0;
        const vh = window.innerHeight;
        const fullH = Math.round(Math.min(560, Math.max(400, vh * 0.62)));
        const startY = vh * 0.98;
        const endY = vh * 0.30;
        const span = Math.max(1, startY - endY);

        // Single layout read; accumulate exact rendered heights so rows 3+ never finish off-screen
        let cursorY = rows[0].getBoundingClientRect().top;
        for (let i = 0; i < rows.length; i += 1) {
          const t = Math.max(0, Math.min(1, (startY - cursorY) / span));
          const h = Math.round(minH + (fullH - minH) * t);
          const hStr = `${h}px`;
          if (rows[i].style.height !== hStr) rows[i].style.height = hStr;
          cursorY += h;
        }
      };

      const schedule = () => {
        if (!rafId) rafId = requestAnimationFrame(update);
      };

      update();
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });

      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        rows.forEach((row) => {
          row.style.height = '';
        });
      };
    });

    return () => mm.revert();
  }, [viewMode, filteredProjects]);

  const positionCursor = (clientX, clientY) => {
    const el = cursorRef.current;
    if (!el) return;
    const pad = 10;
    const offset = 16;
    const w = el.offsetWidth || 132;
    const h = el.offsetHeight || 30;
    let x = clientX + offset;
    if (x + w > window.innerWidth - pad) {
      x = clientX - offset - w;
    }
    x = Math.max(pad, Math.min(window.innerWidth - w - pad, x));
    const y = Math.max(pad, Math.min(window.innerHeight - h - pad, clientY - 14));
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  // Smooth floating [ view project ] orange cursor badge over grid tiles (desktop pointer)
  useEffect(() => {
    if (!cursorVisible || filterOpen || viewMode !== 'grid') return undefined;

    const onMove = (e) => {
      if (!e.target?.closest?.('.fh-sc-media')) {
        setCursorVisible(false);
        return;
      }
      positionCursor(e.clientX, e.clientY);
    };
    const onScroll = () => setCursorVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [cursorVisible, filterOpen, viewMode]);

  // Refresh ScrollTrigger cleanly after view/filter layout shifts (incl. list mode)
  useEffect(() => {
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(raf);
  }, [viewMode, activeFilter]);

  // Lock background scroll and allow Escape to close the case study modal
  useEffect(() => {
    if (!activeProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  const handleProjectAction = (project) => {
    setCursorVisible(false);
    if (project.caseStudy) {
      setActiveProject(project);
    } else if (project.href) {
      const target = document.querySelector(project.href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      else window.location.hash = project.href;
    }
  };

  const handleProjectClick = (e, project) => {
    if (project.caseStudy) {
      e.preventDefault();
      handleProjectAction(project);
    }
  };

  const handleViewChange = (mode) => {
    setCursorVisible(false);
    setViewMode(mode);
  };

  const handleFilterToggle = () => {
    setCursorVisible(false);
    setFilterOpen((o) => !o);
  };

  const handleFilterSelect = (key) => {
    setCursorVisible(false);
    setActiveFilter(key);
    setFilterOpen(false);
  };

  return (
    <section
      id="showcase"
      className="fh-showcase relative z-[12] bg-[#141414] text-[#FFF4E8] border-b border-[#FFF4E8]/15"
    >
      {/* Lean Control Row matching dhk.co.za/projects behavior */}
      <div className="fh-sc-controls">
        <div className="fh-sc-view-toggle" role="group" aria-label="View mode">
          <button
            type="button"
            className={`fh-sc-view-btn${viewMode === 'grid' ? ' is-active' : ''}`}
            onClick={() => handleViewChange('grid')}
            aria-pressed={viewMode === 'grid'}
          >
            grid
          </button>
          <span className="opacity-35 select-none">/</span>
          <button
            type="button"
            className={`fh-sc-view-btn${viewMode === 'list' ? ' is-active' : ''}`}
            onClick={() => handleViewChange('list')}
            aria-pressed={viewMode === 'list'}
          >
            list
          </button>
        </div>

        <div className="fh-sc-filter">
          <button
            type="button"
            className="fh-sc-filter-trigger"
            aria-expanded={filterOpen}
            onClick={handleFilterToggle}
          >
            <span className="fh-sc-filter-bracket">
              {filterOpen ? '[ ∧ ]' : '[ ∨ ]'}
            </span>
            <span>{currentFilterLabel}</span>
          </button>

          {filterOpen && (
            <div className="fh-sc-filter-list" role="menu" aria-label="Filter showcase">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  role="menuitem"
                  className={`fh-sc-filter-item${activeFilter === f.key ? ' is-active' : ''}`}
                  onClick={() => handleFilterSelect(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="fh-sc-section-tag">
          <b>03</b>
          <span>&lt;show_case&gt;</span>
        </div>
      </div>

      {/* GRID VIEW: Vertical stack of full-width expanding project strips */}
      {viewMode === 'grid' ? (
        <div
          ref={gridRef}
          className="fh-sc-grid"
          onPointerLeave={() => setCursorVisible(false)}
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="fh-sc-row"
              onClick={(e) => {
                if (e.target.closest('button, a')) return;
                handleProjectAction(project);
              }}
            >
              {/* Left rail metadata */}
              <div className="fh-sc-meta">
                <div className="fh-sc-meta-top">
                  <div className="fh-sc-meta-head">
                    <span className="fh-sc-title">{project.name}</span>
                    <span className="fh-sc-year">{project.year}</span>
                  </div>
                  <span className="fh-sc-location">{project.location}</span>
                </div>

                <div className="fh-sc-meta-bottom">
                  <div className="fh-sc-detail">
                    <span className="fh-sc-detail-label">Role:</span>
                    <span className="fh-sc-detail-value">{project.role}</span>
                  </div>
                  <div className="fh-sc-detail">
                    <span className="fh-sc-detail-label">Status:</span>
                    <span className="fh-sc-detail-value">{project.status}</span>
                  </div>
                  <div className="fh-sc-see-more-wrap">
                    <RadialRevealButton
                      label="See more"
                      link={project.caseStudy ? '' : project.href}
                      newTab={false}
                      buttonType="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (project.caseStudy) handleProjectAction(project);
                      }}
                      padding="10px 20px"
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
                        fontSize: 13,
                        fontWeight: 500,
                        letterSpacing: '0.01em',
                        lineHeight: 1,
                        textAlign: 'center',
                      }}
                      style={{ minHeight: 36 }}
                    />
                  </div>
                </div>
              </div>

              {/* Right full-bleed project visual */}
              <div
                className={`fh-sc-media${project.imageFit === 'contain' ? ' is-contain' : ''}`}
                style={project.imageBackdrop ? { background: project.imageBackdrop } : undefined}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && !filterOpen) {
                    positionCursor(e.clientX, e.clientY);
                    setCursorVisible(true);
                  }
                }}
                onPointerLeave={() => setCursorVisible(false)}
              >
                <div className="fh-sc-media-inner">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.name}
                      className={`fh-sc-media-img${project.imageFit === 'contain' ? ' is-contain' : ''}`}
                      style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
                    />
                  ) : (
                    <div
                      className="fh-sc-placeholder"
                      style={{ background: project.surface }}
                    >
                      <span className="fh-sc-placeholder-label">
                        {project.category}
                        <br />
                        case study visual
                      </span>
                    </div>
                  )}
                </div>
                <span className="fh-sc-num" aria-hidden="true">
                  {project.num}
                </span>
                <div className="fh-sc-hover-wash" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* LIST VIEW: Borderless 5-column index + orange hover + 5-thumb strip */
        <div className="fh-sc-list">
          {filteredProjects.map((project, idx) => {
            const displayNum = String(idx + 1).padStart(2, '0');
            return (
              <a
                key={project.id}
                href={project.href}
                className="fh-sc-list-item"
                onClick={(e) => handleProjectClick(e, project)}
              >
                <div className="fh-sc-list-row">
                  <span className="fh-sc-list-idx">
                    <span className="fh-sc-list-num">{displayNum}</span>
                    <span className="fh-sc-list-view">[ view ]</span>
                  </span>
                  <span className="fh-sc-list-title">{project.name}</span>
                  <span className="fh-sc-list-disc">{project.disciplines}</span>
                  <span className="fh-sc-list-loc">{project.location}</span>
                  <span className="fh-sc-list-year">{project.year}</span>
                </div>

                <div className="fh-sc-list-strip" aria-hidden="true">
                  {project.swatches.map((swatch, i) => {
                    const isObj = typeof swatch === 'object' && swatch !== null;
                    return (
                      <div
                        key={`${project.id}-${i}`}
                        className={`fh-sc-thumb${isObj && swatch.image ? ' has-img' : ''}`}
                        style={isObj ? undefined : { background: swatch }}
                      >
                        {isObj && swatch.image && (
                          <img
                            src={swatch.image}
                            alt=""
                            className="fh-sc-thumb-img"
                            style={swatch.imagePosition ? { objectPosition: swatch.imagePosition } : undefined}
                          />
                        )}
                        <span className="fh-sc-thumb-num">0{i + 1}</span>
                      </div>
                    );
                  })}
                </div>
              </a>
            );
          })}
        </div>
      )}

      {/* Floating orange cursor badge on desktop grid hover */}
      <div
        ref={cursorRef}
        className={`fh-sc-cursor${cursorVisible && !filterOpen && viewMode === 'grid' ? ' is-visible' : ''}`}
        aria-hidden="true"
      >
        [ view project ]
      </div>

      {/* Case Study Overlay Modal */}
      {activeProject?.caseStudy && (
        <div
          className="fh-cs-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fh-cs-title"
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProject(null);
          }}
        >
          <article className="fh-cs-modal">
            <header className="fh-cs-topbar">
              <div className="fh-cs-topbar-meta">
                <b>{activeProject.num}</b>
                <span>{activeProject.name}</span>
                <span className="opacity-40">/</span>
                <span className="opacity-70">{activeProject.year}</span>
              </div>
              <button
                type="button"
                className="fh-cs-close"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
              >
                [ close × ]
              </button>
            </header>

            {activeProject.image && (
              <div className="fh-cs-hero">
                <img
                  src={activeProject.image}
                  alt={activeProject.name}
                  style={activeProject.imagePosition ? { objectPosition: activeProject.imagePosition } : undefined}
                />
              </div>
            )}

            <div className="fh-cs-body">
              <div className="fh-cs-heading">
                <p className="fh-cs-eyebrow">{activeProject.location} · {activeProject.category}</p>
                <h2 id="fh-cs-title" className="fh-cs-title">
                  {activeProject.name} — <em>{activeProject.caseStudy.tagline}</em>
                </h2>
                <p className="fh-cs-subtitle">{activeProject.caseStudy.subtitle}</p>
              </div>

              <dl className="fh-cs-meta">
                {activeProject.caseStudy.meta.map((item) => (
                  <div key={item.label} className="fh-cs-meta-row">
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="fh-cs-section">
                <h3 className="fh-cs-h3">The Spark</h3>
                {activeProject.caseStudy.spark.map((p) => (
                  <p key={p} className="fh-cs-p">{p}</p>
                ))}
              </div>

              {activeProject.caseStudy.sections.map((sec) => (
                <div key={sec.step} className="fh-cs-section">
                  <div className="fh-cs-step">
                    <b>{sec.step}</b>
                    <span>{sec.phase}</span>
                  </div>
                  <h3 className="fh-cs-h3">{sec.title}</h3>

                  {sec.intro && <p className="fh-cs-p">{sec.intro}</p>}

                  {sec.paragraphs?.map((p) => (
                    <p key={p} className="fh-cs-p">{p}</p>
                  ))}

                  {sec.numbered && (
                    <ol className="fh-cs-list fh-cs-list--num">
                      {sec.numbered.map((item) => (
                        <li key={item.lead}>
                          <strong>{item.lead}</strong> {item.body}
                        </li>
                      ))}
                    </ol>
                  )}

                  {sec.colorNote && <p className="fh-cs-p">{sec.colorNote}</p>}

                  {sec.colorways && (
                    <div className="fh-cs-colorways">
                      {sec.colorways.map((cw) => (
                        <div key={cw.name} className="fh-cs-colorway">
                          <div className="fh-cs-chips" aria-hidden="true">
                            {cw.colors.map((hex) => (
                              <span key={hex} style={{ backgroundColor: hex }} />
                            ))}
                          </div>
                          <strong>{cw.name}</strong>
                          <p>{cw.body}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.subsections?.map((sub) => (
                    <div key={sub.title} className="fh-cs-sub">
                      <h4 className="fh-cs-h4">{sub.title}</h4>
                      {sub.paragraphs?.map((p) => (
                        <p key={p} className="fh-cs-p">{p}</p>
                      ))}
                      {sub.bullets && (
                        <ul className="fh-cs-list">
                          {sub.bullets.map((b) => (
                            <li key={b.lead}>
                              <strong>{b.lead}:</strong> {b.body}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  {sec.bullets && (
                    <ul className="fh-cs-list">
                      {sec.bullets.map((b) => (
                        <li key={b.lead}>
                          <strong>{b.lead}:</strong> {b.body}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              <div className="fh-cs-section fh-cs-outcome">
                <h3 className="fh-cs-h3">The Outcome</h3>
                {activeProject.caseStudy.outcome.map((p) => (
                  <p key={p} className="fh-cs-p">{p}</p>
                ))}
              </div>

              <footer className="fh-cs-footer">
                <span>Have a brand or launch story to build?</span>
                <a
                  href="#contact"
                  className="fh-cs-cta"
                  onClick={() => setActiveProject(null)}
                >
                  Start a project ↗
                </a>
              </footer>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
