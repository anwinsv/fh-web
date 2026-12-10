import React, { useEffect, useState } from 'react';
import './MenuOverlay.css';

const CLOSE_DURATION_MS = 850;

const NAV_LINKS = [
  { num: '00', name: 'First Look', href: '#top' },
  { num: '01', name: 'Introduction', href: '#about' },
  { num: '02', name: 'The Process', href: '#process' },
  { num: '03', name: 'Showcase', href: '#showcase' },
  { num: '04', name: 'Services', href: '#services' },
  { num: '05', name: 'Contact Us', href: '#contact' },
];

const UTILITY_LINKS = [
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
  { label: 'Behance', href: '#' },
];

export default function MenuOverlay({ isOpen, onClose, onNavigate }) {
  const [mounted, setMounted] = useState(isOpen);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        setActive(true);
        return undefined;
      }
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setActive(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    setActive(false);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setMounted(false), reduced ? 0 : CLOSE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(href);
    } else {
      onClose();
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`fh-menu-root ${active ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      {/* Dimmed page backdrop below drawer */}
      <div className="fh-menu-backdrop" onClick={onClose} aria-hidden="true" />

      {/* Top-down layered drawer envelope */}
      <div className="fh-menu-drawer">
        <div className="fh-menu-layer fh-menu-layer--cream" aria-hidden="true" />
        <div className="fh-menu-layer fh-menu-layer--tertiary" aria-hidden="true" />
        <div className="fh-menu-layer fh-menu-layer--secondary" aria-hidden="true" />

        {/* Primary top content layer (#141414) */}
        <div className="fh-menu-layer fh-menu-layer--primary pt-[60px] md:pt-[66px]">
          <div className="wrap w-full flex-1 flex flex-col justify-center pt-5 pb-7 md:py-9 lg:py-11">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-8 items-stretch w-full">
              {/* Left Utility + Legal/Meta Column (secondary column, matches Joby drawer left rail) */}
              <div className="order-2 md:order-1 md:col-span-4 lg:col-span-4 flex flex-col justify-between gap-6 border-t md:border-t-0 border-[#FFF4E8]/15 pt-5 md:pt-1">
                <div
                  className="fh-menu-reveal flex flex-col gap-2"
                  style={{ '--stagger': '320ms' }}
                >
                  <span
                    className="text-xs uppercase tracking-[0.12em] text-[#FDA83A] mb-1"
                    style={{ fontFamily: 'var(--label)' }}
                  >
                    Connect
                  </span>
                  <a
                    href="mailto:hello@flamehead.pro"
                    className="text-sm sm:text-base tracking-[-0.02em] text-[#F36F21] hover:text-[#FDA83A] transition-colors w-fit"
                    style={{ fontFamily: 'var(--label)' }}
                  >
                    hello@flamehead.pro
                  </a>
                  <div className="flex flex-col gap-1.5 mt-1">
                    {UTILITY_LINKS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={onClose}
                        className="text-sm sm:text-[15px] leading-snug tracking-[-0.02em] text-[#F36F21] hover:text-[#FDA83A] transition-colors w-fit"
                        style={{ fontFamily: 'var(--text)' }}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>

                <div
                  className="fh-menu-reveal flex flex-col gap-1 text-xs text-[#FFF4E8]/70"
                  style={{ fontFamily: 'var(--label)', '--stagger': '390ms' }}
                >
                  <span>Kerala, India — 09°58&apos;N 76°17&apos;E</span>
                  <div className="flex items-center gap-4 pt-0.5">
                    <a
                      href="#contact"
                      onClick={(e) => handleLinkClick(e, '#contact')}
                      className="text-[#FFF4E8]/65 hover:text-[#FDA83A] transition-colors"
                    >
                      Privacy
                    </a>
                    <a
                      href="#contact"
                      onClick={(e) => handleLinkClick(e, '#contact')}
                      className="text-[#FFF4E8]/65 hover:text-[#FDA83A] transition-colors"
                    >
                      Cookies
                    </a>
                  </div>
                </div>
              </div>

              {/* Center-Right Main Navigation Column */}
              <nav
                aria-label="Primary sections"
                className="order-1 md:order-2 md:col-start-5 md:col-span-8 lg:col-start-5 lg:col-span-8 flex flex-col justify-center gap-2 sm:gap-2.5 lg:gap-3"
              >
                {NAV_LINKS.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="fh-menu-reveal fh-menu-nav-link group inline-flex items-baseline gap-3 sm:gap-4 w-fit"
                    style={{ '--stagger': `${310 + index * 42}ms` }}
                  >
                    <span
                      className="min-w-[26px] text-xs sm:text-sm tracking-[0.06em] text-[#FDA83A] opacity-85 group-hover:opacity-100 transition-opacity select-none"
                      style={{ fontFamily: 'var(--label)' }}
                    >
                      {link.num}
                    </span>
                    <span
                      className="disp font-semibold tracking-[-0.04em] leading-[1.06]"
                      style={{
                        fontFamily: 'var(--title)',
                        fontSize: 'clamp(28px, 3.6vw, 54px)',
                      }}
                    >
                      {link.name}
                    </span>
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
