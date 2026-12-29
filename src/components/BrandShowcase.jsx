import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import RadialRevealButton from './originkit/ui/radial-reveal-button';
import wachiniHero from '../assets/images/wachini-hero.jpg';
import './BrandShowcase.css';

// Real project photography can be dropped directly into `image` per entry
const PROJECTS = [
  {
    id: 0,
    num: '01',
    name: 'Wachini',
    category: 'Brand Identity & Collateral',
    role: 'Brand identity, Brand collateral, Pitch deck',
    status: 'Completed',
    location: 'E-mobility Startup',
    year: '2023',
    slug: 'wachini',
    href: '/cases/wachini',
    image: wachiniHero,
    imagePosition: '50% 6%',
    surface: 'radial-gradient(circle at 22% 28%, rgba(243, 111, 33, 0.34) 0%, rgba(20, 20, 20, 0) 54%), linear-gradient(135deg, #161616 0%, #0d0d0d 62%, #291410 100%)',
  },
  {
    id: 1,
    num: '02',
    name: 'Vyali Mobility',
    category: 'Digital Product & Interface',
    role: 'Digital product, Interface',
    status: 'Concept',
    location: 'Kerala, India',
    year: '2026',
    href: '#contact',
    image: null,
    surface: 'radial-gradient(circle at 78% 24%, rgba(229, 55, 42, 0.32) 0%, rgba(20, 20, 20, 0) 52%), linear-gradient(135deg, #1b1d1e 0%, #171717 60%, #261b18 100%)',
  },
  {
    id: 2,
    num: '03',
    name: 'Ember Atelier',
    category: 'Spatial Design & Identity',
    role: 'Spatial design, Identity',
    status: 'Concept',
    location: 'Kerala, India',
    year: '2025',
    href: '#contact',
    image: null,
    surface: 'radial-gradient(circle at 50% 78%, rgba(243, 111, 33, 0.28) 0%, rgba(20, 20, 20, 0) 58%), linear-gradient(135deg, #26211e 0%, #191716 55%, #2b1d18 100%)',
  },
  {
    id: 3,
    num: '04',
    name: 'Malabar Pulse',
    category: 'Editorial & Campaign',
    role: 'Editorial, Campaign',
    status: 'Concept',
    location: 'Kerala, India',
    year: '2025',
    href: '#contact',
    image: null,
    surface: 'radial-gradient(circle at 30% 65%, rgba(229, 55, 42, 0.3) 0%, rgba(20, 20, 20, 0) 56%), linear-gradient(135deg, #231917 0%, #161515 55%, #311d15 100%)',
  },
];

export default function BrandShowcase({ onOpenCase }) {
  const [cursorVisible, setCursorVisible] = useState(false);

  const gridRef = useRef(null);
  const cursorRef = useRef(null);

  // dhk.co.za-style live viewport-relative strip expansion (avoids static offset drift on rows 3+)
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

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
  }, []);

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
    if (!cursorVisible) return undefined;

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
  }, [cursorVisible]);

  const handleProjectAction = (project) => {
    setCursorVisible(false);
    if (project.slug && onOpenCase) {
      onOpenCase(project.slug);
    } else if (project.href) {
      const target = document.querySelector(project.href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      else window.location.hash = project.href;
    }
  };

  return (
    <section
      id="showcase"
      className="fh-showcase relative z-[12] bg-[#141414] text-[#FFF4E8] border-b border-[#FFF4E8]/15"
    >
      {/* Top Showcase label bar (scrolls normally with the section) */}
      <div className="fh-sc-controls">
        <div className="fh-sc-section-tag">
          <b>03</b>
          <span>&lt;show_case&gt;</span>
        </div>
      </div>

      {/* Vertical stack of full-width expanding project strips */}
      <div
        ref={gridRef}
        className="fh-sc-grid"
        onPointerLeave={() => setCursorVisible(false)}
      >
        {PROJECTS.map((project) => (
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
                    link={project.href}
                    newTab={false}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (project.slug && onOpenCase) {
                        e.preventDefault();
                        handleProjectAction(project);
                      }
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
              className="fh-sc-media"
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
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
                    className="fh-sc-media-img"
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

      {/* Floating orange cursor badge on desktop media hover */}
      <div
        ref={cursorRef}
        className={`fh-sc-cursor${cursorVisible ? ' is-visible' : ''}`}
        aria-hidden="true"
      >
        [ view project ]
      </div>
    </section>
  );
}
