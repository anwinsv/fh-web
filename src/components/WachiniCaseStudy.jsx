import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import wachiniHero from '../assets/images/wachini-hero.jpg';
import img1 from '../assets/images/wachini/img-1.jpg';
import img2 from '../assets/images/wachini/img-2.jpg';
import img3 from '../assets/images/wachini/img-3.jpg';
import logoAnatomy from '../assets/images/wachini/logo-anatomy.jpg';
import logoLockup from '../assets/images/wachini/logo-lockup.png';
import colorwayRed from '../assets/images/wachini/colorway-red.png';
import colorwayAmber from '../assets/images/wachini/colorway-amber.png';
import lockupDarkWR from '../assets/images/wachini/lockup-dark-white-red.jpg';
import lockupDarkWY from '../assets/images/wachini/lockup-dark-white-yellow.jpg';
import lockupDarkYW from '../assets/images/wachini/lockup-dark-yellow-white.jpg';
import lockupLightBR from '../assets/images/wachini/lockup-light-black-red.jpg';
import lockupLightBY from '../assets/images/wachini/lockup-light-black-yellow.jpg';
import lockupLightYB from '../assets/images/wachini/lockup-light-yellow-black.jpg';
import refineN1 from '../assets/images/wachini/refine-n1.jpg';
import refineN2 from '../assets/images/wachini/refine-n2.jpg';
import refineBefore from '../assets/images/wachini/refine-before.jpg';
import './WachiniCaseStudy.css';

gsap.registerPlugin(ScrollTrigger);

const LOCKUP_VARIANTS = [
  { src: lockupDarkWR, alt: 'Wachini white and red lockup on black', tone: 'dark' },
  { src: lockupLightBR, alt: 'Wachini black and red lockup on white', tone: 'light', padded: true },
  { src: lockupDarkWY, alt: 'Wachini white and amber yellow lockup on black', tone: 'dark' },
  { src: lockupLightBY, alt: 'Wachini black and amber yellow lockup on white', tone: 'light' },
  { src: lockupDarkYW, alt: 'Wachini amber yellow and white lockup on black', tone: 'dark' },
  { src: lockupLightYB, alt: 'Wachini amber yellow and black lockup on white', tone: 'light' },
];

const COLORWAYS = [
  {
    src: colorwayRed,
    alt: 'Wachini primary color palette: dark #241F21, light #FFFCFC, and secondary red #BD2E37',
  },
  {
    src: colorwayAmber,
    alt: 'Wachini alternate color palette: dark #241F21, light #FFFCFC, and secondary amber yellow #EFB118',
  },
];

export default function WachiniCaseStudy({ onNavigate }) {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = 'Wachini — Case Study | Flame Head';
    return () => {
      document.title = 'Flame Head — One spark away from extraordinary';
    };
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.wcs-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray('.wcs-scroll-reveal').forEach((el) => {
          gsap.from(el, {
            y: 34,
            opacity: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        gsap.from('.wcs-next-line > span', {
          yPercent: 112,
          duration: 0.82,
          stagger: 0.09,
          ease: 'power4.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.wcs-next',
            start: 'top 88%',
            once: true,
          },
        });

        gsap.fromTo(
          '.wcs-next-thumb img',
          { scale: 1.18, yPercent: -5 },
          {
            scale: 1.04,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: '.wcs-next',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }, page);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const goHome = (e, hash = '') => {
    e.preventDefault();
    onNavigate('/', hash);
  };

  return (
    <main ref={pageRef} className="wcs-page">
      {/* HERO + STICKY EDITORIAL SPLIT */}
      <section className="wcs-hero">
        <div className="wcs-hero-left">
          <div className="wcs-hero-heading">
            <h1 className="wcs-title wcs-reveal">Wachini</h1>
            <p className="wcs-tagline wcs-reveal">E-mobility Startup</p>
            <div className="wcs-hero-meta wcs-reveal">
              <span className="wcs-meta-value">Rebranding &amp; Brand Identity</span>
              <span className="wcs-meta-value">Completed</span>
            </div>
            <div className="wcs-hero-index wcs-reveal">
              <b>01</b>
              <span>&lt;case_study&gt;</span>
            </div>
          </div>
        </div>

        <div className="wcs-hero-right">
          <div className="wcs-hero-intro">
            <figure className="wcs-hero-media wcs-reveal">
              <img
                src={wachiniHero}
                alt="Wachini electric cycle studio profile"
              />
            </figure>

            <p className="wcs-lead wcs-reveal">
              Rebranding an electric cycle startup and designing visual direction and business creatives.
            </p>
          </div>

          <figure className="wcs-desc-media wcs-scroll-reveal">
            <img
              src={img1}
              alt="Wachini mint electric cycle showing the rebranded mark on the frame"
            />
          </figure>
        </div>
      </section>

      {/* The brief + 01 /Discover */}
      <section className="wcs-band wcs-scroll-reveal">
        <div className="wcs-pair-media">
          <figure className="wcs-pair-landscape">
            <img
              src={img2}
              alt="Wachini electric motorcycle concept with white tank and cheetah mark"
            />
          </figure>
          <figure className="wcs-pair-portrait">
            <img
              src={img3}
              alt="Dark electric road bike with amber headlight and red taillight reflecting on a glossy floor"
            />
          </figure>
        </div>
        <div className="wcs-caption">
          <span className="lab">
            <b>01</b>
            <span>/Discover</span>
          </span>
        </div>

        <h2 className="wcs-h2 wcs-brief-title">The brief</h2>
        <div className="wcs-editorial-grid wcs-brief-grid">
          <div className="wcs-editorial-col">
            <p className="wcs-body">
              Before it became Wachini, the startup went by another name. Their product
              direction and content were already sorted out, so they brought me in to redo the
              brand and define its identity from the ground up.
            </p>
          </div>

          <div className="wcs-editorial-col">
            <p className="wcs-body">
              The founders picked the name Wachini, inspired by East African safari radio slang
              for a cheetah.
            </p>
            <p className="wcs-body">
              Most electric cycle brands lean into soft greens and eco imagery. With a cheetah
              as the starting point, I went the other way and gave the brand a sharper,
              performance-focused look.
            </p>
          </div>
        </div>
      </section>

      {/* 02 /Explore */}
      <section className="wcs-band wcs-scroll-reveal">
        <div className="wcs-caption">
          <span className="lab">
            <b>02</b>
            <span>/Explore</span>
          </span>
        </div>

        <h2 className="wcs-h2 wcs-brief-title">Challenges</h2>
        <div className="wcs-editorial-grid wcs-brief-grid">
          <div className="wcs-editorial-col">
            <p className="wcs-body">
              Drawing a cheetah that works on a bike frame meant keeping it from reading like
              a cartoon or a sports mascot. I built the mark from flat, angled shapes that
              match the geometry of a bike frame, so it sits naturally along the tube.
            </p>
            <p className="wcs-body">
              To keep the brand distinct in the creatives, black backgrounds paired with red
              pulled straight from the logo gave the bikes and visuals more weight and a
              sportier feel.
            </p>
          </div>

          <div className="wcs-editorial-col">
            <p className="wcs-body">
              Early rounds tested a bike-fork shape tucked into the cheetah&apos;s torso and a
              separate cheetah detail inside the wordmark&apos;s C before stripping it back to
              the cleaner final mark.
            </p>
          </div>
        </div>
      </section>

      {/* 03 /Create — Finished identity system */}
      <section className="wcs-band wcs-scroll-reveal">
        <div className="wcs-split-media">
          <figure className="wcs-anatomy-media">
            <img
              src={logoAnatomy}
              alt="Wachini logo anatomy calling out the angled outline, hidden W negative space, and red tail tip"
            />
          </figure>

          <div className="wcs-split-right">
            <figure className="wcs-lockup-media">
              <img
                src={logoLockup}
                alt="Wachini typography system (Gotham Bold Italic, Gotham Bold, Raleway) alongside the primary black and red logo lockup on white"
              />
            </figure>

            <div className="wcs-colorways">
              {COLORWAYS.map((cw) => (
                <figure key={cw.alt} className="wcs-colorway-img">
                  <img src={cw.src} alt={cw.alt} />
                </figure>
              ))}
            </div>
          </div>
        </div>

        <div className="wcs-lockups-grid">
          {LOCKUP_VARIANTS.map((item) => (
            <figure
              key={item.alt}
              className={`wcs-lockup-tile wcs-lockup-tile--${item.tone}${item.padded ? ' is-padded' : ''}`}
            >
              <img src={item.src} alt={item.alt} />
            </figure>
          ))}
        </div>

        <div className="wcs-caption">
          <span className="lab">
            <b>03</b>
            <span>/Create</span>
          </span>
        </div>

        <div className="wcs-editorial-grid">
          <div className="wcs-editorial-col">
            <h2 className="wcs-h2">The logo</h2>
            <p className="wcs-body">
              The cheetah is drawn mid-stride with sharp edges. Tucked into the negative space
              between its body and legs is a hidden W.
            </p>
            <p className="wcs-body">
              It sits beside an italic WACHINI wordmark and a spaced-out FUTURE. NOW. tagline.
              The same mark works as a small frame decal or across large brand visuals.
            </p>
          </div>

          <div className="wcs-editorial-col">
            <h2 className="wcs-h2">Typography</h2>
            <p className="wcs-body">The type system pairs two geometric sans families:</p>
            <div className="wcs-type-list">
              <div className="wcs-type-row">
                <strong>Main titles:</strong>{' '}
                <span>
                  Gotham Bold Italic, matching the forward slant of the wordmark and the speed
                  of the mark.
                </span>
              </div>
              <div className="wcs-type-row">
                <strong>Subtitles:</strong>{' '}
                <span>
                  Gotham Bold (upright), keeping section breaks steady and easy to scan.
                </span>
              </div>
              <div className="wcs-type-row">
                <strong>Body and captions:</strong>{' '}
                <span>
                  Raleway, keeping longer copy light and readable against dark backgrounds.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 /Refine + Outcome */}
      <section className="wcs-band wcs-scroll-reveal">
        <div className="wcs-refine-grid">
          <div className="wcs-refine-pair">
            <figure className="wcs-refine-tile">
              <img
                src={refineN1}
                alt="Wachini N1 Lifestyle Choice black electric cycle with rebranded frame mark"
              />
            </figure>
            <figure className="wcs-refine-tile">
              <img
                src={refineN2}
                alt="Wachini N2 Performance Choice white electric cycle with rebranded frame mark"
              />
            </figure>
          </div>

          <figure className="wcs-refine-tile wcs-refine-before">
            <img
              src={refineBefore}
              alt="Unbranded matte-black electric road bike frame before logo placement"
            />
          </figure>
        </div>

        <div className="wcs-caption">
          <span className="lab">
            <b>04</b>
            <span>/Refine</span>
          </span>
        </div>

        <div className="wcs-editorial-grid">
          <div className="wcs-editorial-col">
            <p className="wcs-body">
              A couple of practical things came up while rolling the identity across the
              product assets.
            </p>
            <p className="wcs-body">
              First, the product photos they sent over still had the old brand&apos;s logo on
              the frames. I removed it and placed the new Wachini mark across the white, black,
              matte grey, and mint bike variants, plus the outdoor and dark studio shots.
            </p>
            <p className="wcs-body">
              Second, the numbers and model names changed a few times before the lineup
              settled, including swapping N1 and N2 around. Keeping the layouts simple meant
              those updates could go in without reworking the visual system.
            </p>
          </div>

          <div className="wcs-editorial-col wcs-outcome-box">
            <div className="lab">
              <b>→</b>
              <span>Outcome</span>
            </div>
            <p className="wcs-outcome-lead">
              Wachini later launched two electric cycle models and was bought out by a large
              company.
            </p>
          </div>
        </div>
      </section>

      {/* Back to showcase footer */}
      <footer className="wcs-next">
        <a
          href="/#showcase"
          className="wcs-next-link"
          onClick={(e) => goHome(e, '#showcase')}
        >
          <div className="wcs-next-left">
            <h2 className="wcs-next-title">
              <span className="wcs-next-line">
                <span>back to</span>
              </span>
              <span className="wcs-next-line">
                <span>showcase</span>
              </span>
            </h2>
            <div className="wcs-next-meta">
              <span>Flame Head · selected works</span>
              <span>explore more projects ↗</span>
            </div>
          </div>

          <div className="wcs-next-thumb" aria-hidden="true">
            <img src={wachiniHero} alt="" />
          </div>
        </a>
      </footer>
    </main>
  );
}
