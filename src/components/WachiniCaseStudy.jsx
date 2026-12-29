import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import mascotSvg from '../assets/images/fh_mascot.svg';
import wachiniHero from '../assets/images/wachini-hero.jpg';
import slideCover from '../assets/images/wachini/slide-01-cover.jpg';
import slideVision from '../assets/images/wachini/slide-02-vision.jpg';
import slideN1 from '../assets/images/wachini/slide-07-n1.jpg';
import slideN1Mint from '../assets/images/wachini/slide-08-n1-mint.jpg';
import slideN1Grey from '../assets/images/wachini/slide-09-n1-grey.jpg';
import slideN2 from '../assets/images/wachini/slide-10-n2.jpg';
import slideN2White from '../assets/images/wachini/slide-11-n2-white.jpg';
import slideEcosystem from '../assets/images/wachini/slide-14-ecosystem.jpg';
import slideConcept from '../assets/images/wachini/slide-16-concept.jpg';
import RadialRevealButton from './originkit/ui/radial-reveal-button';
import './WachiniCaseStudy.css';

gsap.registerPlugin(ScrollTrigger);

const SPECS = [
  { label: 'Role', value: 'Brand Identity, Visual Direction, Pitch Deck Design & Asset Compositing' },
  { label: 'Scope', value: 'Rebrand · Logo System · Color System · Custom Iconography · 18-Slide Pitch Deck · Product Photo Rebranding' },
  { label: 'Year', value: '2023' },
  { label: 'Timeline', value: '1 Month' },
  { label: 'Outcome', value: 'Launched 2 electric cycle models; later acquired by a larger company' },
];

const DECK_CARDS = [
  {
    id: 'n1',
    num: '01',
    tag: 'N1 — ROAD BIKE',
    title: 'Speed & agility',
    body: 'Forward-leaning italic typography, speed chevrons, and oversized translucent N1 watermarks behind the frame.',
    primaryImg: slideN1,
    secondaryImg: slideN1Mint,
    altPrimary: 'Wachini N1 Road Bike pitch deck slide',
    altSecondary: 'Wachini N1 Road Bike features slide in mint colorway',
  },
  {
    id: 'n2',
    num: '02',
    tag: 'N2 — CITY BIKE',
    title: 'Comfort & control',
    body: 'Grounded upright bold typography, subtle skyline accents, and clean structural linework for urban commuting.',
    primaryImg: slideN2,
    secondaryImg: slideN2White,
    altPrimary: 'Wachini N2 City Bike pitch deck slide',
    altSecondary: 'Wachini N2 City Bike features slide in white colorway',
  },
  {
    id: 'eco',
    num: '03',
    tag: 'WACHINIVERSE & FINISH',
    title: 'Ecosystem system',
    body: 'Six custom line-art icons bridging taillight red into cheetah-coat amber — paired below with the N1 matte-grey frame finish.',
    primaryImg: slideEcosystem,
    secondaryImg: slideN1Grey,
    altPrimary: 'Wachiniverse ecosystem slide with custom gradient icons',
    altSecondary: 'Wachini N1 frame variant in matte grey',
  },
];

const COLORWAYS = [
  {
    name: 'Primary — Stealth Black & Taillight Red',
    body: "Red sits at the very tip of the cheetah's tail — a nod to an EV tail lamp leaving a sharp light trail in the dark. The same red carries across the forward-leaning W in the wordmark and into NOW. of the tagline.",
    swatches: ['#0D0D0D', '#E5372A'],
  },
  {
    name: 'Alternate — Cheetah Coat Amber',
    body: "Inspired directly by the warmth of a cheetah's coat, giving the identity a high-energy secondary palette without losing sharpness.",
    swatches: ['#FDA83A', '#141414'],
  },
];

export default function WachiniCaseStudy({ onNavigate }) {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = 'Wachini — Case Study | Flame Head';
    return () => {
      document.title = 'Flame Head — Design Studio';
    };
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Masked line & block entrance reveals mirroring reference choreography
        gsap.from('.wcs-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray('.wcs-scroll-reveal').forEach((el) => {
          gsap.from(el, {
            y: 36,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // Staggered 3-card deck gallery reveal
        gsap.from('.wcs-deck-card', {
          y: 48,
          opacity: 0,
          duration: 0.78,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.wcs-deck-grid',
            start: 'top 82%',
            once: true,
          },
        });

        // Masked stacked line reveal on footer CTA
        gsap.from('.wcs-next-line > span', {
          yPercent: 112,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power4.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.wcs-next',
            start: 'top 88%',
            once: true,
          },
        });

        // Subtle scroll-linked parallax on footer thumbnail
        gsap.fromTo(
          '.wcs-next-thumb img',
          { scale: 1.2, yPercent: -6 },
          {
            scale: 1.04,
            yPercent: 6,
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
    <div ref={pageRef} className="wcs-page">
      {/* Light cream frosted header — stays crisp over both cream and dark imagery */}
      <header className="wcs-nav">
        <a
          href="/"
          className="wcs-nav-brand"
          onClick={(e) => goHome(e)}
          aria-label="Flame Head Home"
        >
          <img src={mascotSvg} alt="" width="30" height="36" className="wcs-nav-logo" />
          <span className="wcs-nav-wordmark">FLAME HEAD</span>
        </a>

        <a
          href="/#showcase"
          className="wcs-nav-back"
          onClick={(e) => goHome(e, '#showcase')}
        >
          <span className="wcs-nav-back-arrow" aria-hidden="true">←</span>
          <span>Back to showcase</span>
        </a>

        <div className="wcs-nav-cta">
          <RadialRevealButton
            label="Start a project"
            link="/#contact"
            newTab={false}
            onClick={(e) => goHome(e, '#contact')}
            padding="9px 16px"
            rounded={100}
            border={{ borderWidth: 0, borderStyle: 'none', borderColor: 'transparent' }}
            colors={{
              fill: '#E5372A',
              textColor: '#FFF4E8',
              hoverFill: '#141414',
              hoverTextColor: '#FFF4E8',
            }}
            font={{
              fontFamily: 'var(--label)',
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: '0.02em',
              lineHeight: 1,
              textAlign: 'center',
            }}
            style={{ minHeight: 34 }}
          />
        </div>
      </header>

      <main className="wcs-main">
        {/* HERO + STICKY EDITORIAL SPLIT (mirroring brandonyasin.com/cases/louis-vuitton) */}
        <section className="wcs-hero">
          <div className="wcs-hero-left">
            <div className="wcs-eyebrow wcs-reveal">
              <b>01</b>
              <span>Case study</span>
            </div>
            <h1 className="wcs-title wcs-reveal">wachini</h1>
            <p className="wcs-tagline wcs-reveal">
              <em>Future. Now.</em>
            </p>

            <div className="wcs-hero-meta wcs-reveal">
              <div>
                <span>E-mobility Startup</span>
                <span>2023 · 1 Month</span>
              </div>
              <div>
                <span>Brand Identity</span>
                <span>Collateral &amp; Pitch Deck</span>
              </div>
            </div>
          </div>

          <div className="wcs-hero-right">
            <figure className="wcs-hero-media wcs-reveal">
              <img
                src={wachiniHero}
                alt="Wachini electric cycle studio profile with glowing taillight and rims"
              />
            </figure>

            <div className="wcs-desc wcs-scroll-reveal">
              <p className="wcs-lead">
                Rebranding an electric cycle startup into a bold, unmistakable mobility brand.
                A full rebrand, custom geometric identity, and 18-slide pitch deck crafted in
                one month — built to look as fast as the bikes were engineered to be.
              </p>

              <dl className="wcs-specs">
                {SPECS.map((item) => (
                  <div key={item.label} className="wcs-spec-row">
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 01. FULL-WIDTH COVER & DISCOVER */}
        <section className="wcs-band wcs-scroll-reveal">
          <figure className="wcs-wide-media">
            <img
              src={slideCover}
              alt="Wachini Pitch Deck cover pairing the white and red leaping cheetah lockup with a drop-bar handlebar close-up"
            />
          </figure>
          <div className="wcs-caption">
            <span>
              <b>01.</b> Discover — Finding the Pulse Behind the Name
            </span>
            <span>Pitch deck cover · 18 slides</span>
          </div>

          <div className="wcs-editorial-grid">
            <div className="wcs-editorial-col">
              <h2 className="wcs-h2">The Spark</h2>
              <p className="wcs-body">
                Before it was Wachini, the startup had a different name — and a look that
                didn&apos;t match its ambition. With a clear vision and product direction already
                on the table, they needed a fresh identity and a pitch deck that could walk into
                a room, hold attention, and make their electric cycles look as fast and modern
                as they were built to be.
              </p>
              <p className="wcs-body">
                We had <strong>one month</strong> to rethink the brand from the ground up, give
                it a visual signature people would remember, and package the entire story into a
                sharp, cohesive deck.
              </p>
            </div>

            <div className="wcs-editorial-col">
              <h2 className="wcs-h2">Built around a cheetah</h2>
              <p className="wcs-body">
                The founders coined the name <strong>Wachini</strong> — inspired by East African
                safari radio slang for a cheetah.
              </p>
              <p className="wcs-body">
                That single reference immediately gave the brand a clear physical feeling: low,
                poised, fast, and built to slice through silence. Instead of leaning into
                predictable &ldquo;green eco-tech&rdquo; clichés, the brief pointed somewhere
                sharper — electric mobility with the stance and energy of a performance machine.
              </p>
            </div>
          </div>
        </section>

        {/* 02. IDENTITY, COLORWAYS & PLACEHOLDERS */}
        <section className="wcs-band wcs-scroll-reveal">
          <div className="wcs-split-media">
            <div className="wcs-placeholder wcs-placeholder--anatomy">
              <span className="wcs-ph-tag">[ Placeholder · Asset pending ]</span>
              <strong className="wcs-ph-title">Logo Anatomy Frame</strong>
              <p className="wcs-ph-note">
                Annotated zoom-in on matte dark ground highlighting the hidden negative-space{' '}
                <b>W</b> inside the torso, the faceted frame-inspired silhouette, and the
                detached taillight-red tip.
              </p>
            </div>

            <div className="wcs-split-right">
              <figure className="wcs-frame-16x9">
                <img
                  src={slideVision}
                  alt="Wachini mission and vision pitch deck slide on dark fluid backdrop"
                />
              </figure>

              <div className="wcs-colorways">
                {COLORWAYS.map((cw) => (
                  <div key={cw.name} className="wcs-colorway">
                    <div className="wcs-chips" aria-hidden="true">
                      {cw.swatches.map((hex) => (
                        <span key={hex} style={{ backgroundColor: hex }} />
                      ))}
                    </div>
                    <strong>{cw.name}</strong>
                    <p>{cw.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="wcs-caption">
            <span>
              <b>02.</b> Explore &amp; Craft — Turning Speed Into a System
            </span>
            <span>Mark, hidden &ldquo;W&rdquo; &amp; colorways</span>
          </div>

          <div className="wcs-editorial-grid">
            <div className="wcs-editorial-col">
              <h2 className="wcs-h2">Two visual questions</h2>
              <ol className="wcs-num-list">
                <li>
                  <strong>How do you make a cheetah feel engineered, not illustrated?</strong>{' '}
                  Soft curves felt too organic; aggressive sports-mascot lines felt dated. The
                  answer was faceted, angular geometry — crisp cuts that mirror the silhouette
                  of a modern aluminium and carbon bike frame.
                </li>
                <li>
                  <strong>
                    How do you present electric cycles so they look bold inside a dark pitch
                    deck?
                  </strong>{' '}
                  Leaning heavily into matte black backgrounds and high-voltage red accents
                  turned every slide into a stage for the bikes — moody, high-contrast, and
                  unapologetically sporty.
                </li>
              </ol>
            </div>

            <div className="wcs-editorial-col">
              <h2 className="wcs-h2">The Mark &amp; Hidden &ldquo;W&rdquo;</h2>
              <p className="wcs-body">
                Every line in the leaping cheetah pulls double duty. Tucked into the negative
                space between the torso and legs sits a clean, angular <strong>&ldquo;W&rdquo;</strong>{' '}
                — subtle enough that you catch it on a second look, structural enough that it
                anchors the whole silhouette.
              </p>
              <p className="wcs-body">
                Paired with the italicized <code>WACHINI</code> wordmark and tracked-out{' '}
                <code>FUTURE. NOW.</code> tagline, the logo scales cleanly from tiny frame
                decals to full-bleed presentation covers.
              </p>
              <div className="wcs-placeholder wcs-placeholder--strip">
                <span className="wcs-ph-tag">[ Placeholder ]</span>
                <span>
                  Side-by-side lockup variants: Black/Red primary, White/Red dark-mode &amp;
                  Amber/Black alternate
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 03. STAGGERED 3-CARD DECK GALLERY (brandonyasin 02. EDITORIAL rhythm, tightened) */}
        <section className="wcs-band">
          <div className="wcs-deck-grid">
            {DECK_CARDS.map((card) => (
              <article key={card.id} className="wcs-deck-card">
                <div className="wcs-deck-card-head">
                  <span className="wcs-deck-tag">
                    <b>{card.num}</b> {card.tag}
                  </span>
                  <h3 className="wcs-deck-title">{card.title}</h3>
                </div>

                <figure className="wcs-deck-img">
                  <img src={card.primaryImg} alt={card.altPrimary} />
                </figure>

                <p className="wcs-deck-body">{card.body}</p>

                <figure className="wcs-deck-subimg">
                  <img src={card.secondaryImg} alt={card.altSecondary} />
                </figure>
              </article>
            ))}
          </div>

          <div className="wcs-caption">
            <span>
              <b>03.</b> Pitch Deck System — N1, N2 &amp; Wachiniverse
            </span>
            <span>Curated design-focused slides</span>
          </div>
        </section>

        {/* 04. REFINE, FUTURE VISION & OUTCOME */}
        <section className="wcs-band wcs-scroll-reveal">
          <div className="wcs-refine-grid">
            <figure className="wcs-frame-16x9 wcs-refine-main">
              <img
                src={slideConcept}
                alt="Wachini Future Visions electric motorcycle concept slide"
              />
            </figure>

            <div className="wcs-placeholder wcs-placeholder--before-after">
              <span className="wcs-ph-tag">[ Placeholder · Asset pending ]</span>
              <strong className="wcs-ph-title">Frame Rebrand Before / After</strong>
              <p className="wcs-ph-note">
                Drop-in slot for detail crops showing the Wachini mark seated on white, mint,
                matte grey, and black frames — plus an unedited old-branding vs. rebranded
                comparison slider.
              </p>
            </div>
          </div>

          <div className="wcs-caption">
            <span>
              <b>04.</b> Refine — Rebranding the Real World
            </span>
            <span>Future Visions electric motorcycle concept</span>
          </div>

          <div className="wcs-editorial-grid">
            <div className="wcs-editorial-col">
              <h2 className="wcs-h2">Rolling with revisions</h2>
              <ul className="wcs-bullet-list">
                <li>
                  <strong>Swapping out the old brand on existing photos:</strong> Product
                  photography arrived carrying the startup&apos;s previous branding. Each frame
                  was cleaned up and re-branded with the new Wachini mark so every color
                  variant — road, city, and future concept — looked shot for the new identity
                  from day one.
                </li>
                <li>
                  <strong>Shifting specs and model names:</strong> Numbers and model names
                  evolved more than once — including swapping the <strong>N1</strong> and{' '}
                  <strong>N2</strong> designations as the lineup settled. Because the identity
                  and slide grid were built modularly, every update snapped into place cleanly.
                </li>
              </ul>
            </div>

            <div className="wcs-editorial-col wcs-outcome-box">
              <div className="wcs-eyebrow">
                <b>→</b>
                <span>The Outcome</span>
              </div>
              <p className="wcs-outcome-lead">
                Full rebrand, identity system, product photo rebranding, custom iconography, and
                the final 18-slide pitch deck — all delivered in <strong>one month</strong>.
              </p>
              <p className="wcs-body">
                Wachini went on to launch <strong>two electric cycle models</strong> into the
                market and was later <strong>acquired by a larger company</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* NEXT / BACK FOOTER (masked stacked display reveal mirroring reference footer) */}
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
                <span>FLAME HEAD · SELECTED WORKS</span>
                <span>EXPLORE MORE PROJECTS ↗</span>
              </div>
            </div>

            <div className="wcs-next-thumb" aria-hidden="true">
              <img src={wachiniHero} alt="" />
            </div>
          </a>
        </footer>
      </main>
    </div>
  );
}
