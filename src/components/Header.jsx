import React, { useState, useEffect, useRef } from 'react';
import { useKochiClock } from '../hooks/useKochiClock';
import mascotSvg from '../assets/images/fh_mascot.svg';
import RadialRevealButton from './originkit/ui/radial-reveal-button';

export default function Header({
  isMenuOpen,
  setIsMenuOpen,
  ready = true,
  revealMode = 'drop',
  darkClock = false,
  onNavigate,
}) {
  const kochiTime = useKochiClock();
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const prevScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 24);
      const diff = currentScrollY - prevScrollY.current;

      // Always show at the very top of the page
      if (currentScrollY <= 4) {
        setIsVisible(true);
        prevScrollY.current = currentScrollY;
        return;
      }

      // Accumulate sub-pixel deltas so slow/smooth Lenis frames never swallow small scrolls
      if (Math.abs(diff) < 0.5) return;

      if (diff > 0) {
        if (!isMenuOpen) {
          setIsVisible(false);
        }
      } else {
        setIsVisible(true);
      }

      prevScrollY.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMenuOpen]);

  const isFadeMode = revealMode === 'fade';
  const isSplitHandoff = revealMode === 'split-handoff';
  const isStaticHeader = isFadeMode || isSplitHandoff;

  return (
    <header
      id="top"
      className={`select-none ${isScrolled ? 'is-scrolled' : ''} ${
        isMenuOpen ? 'menu-open' : ''
      } ${darkClock && !isScrolled && !isMenuOpen ? 'is-clock-dark' : ''} ${
        isFadeMode ? 'is-fade-mode' : ''
      } ${
        isSplitHandoff ? 'is-split-handoff' : ''
      } ${ready ? 'is-ready' : ''} ${
        ready && isVisible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      style={
        isStaticHeader
          ? {
              transform: isVisible ? 'translateY(0)' : 'translateY(-74px)',
              opacity: isVisible ? 1 : 0,
            }
          : {
              transform: ready && isVisible ? 'translateY(0)' : 'translateY(-74px)',
              opacity: ready && isVisible ? 1 : 0,
            }
      }
    >
      <div className="flat-nav-inner">
        {/* Logo Group (Mascot Icon + Brand Text) */}
        <a
          className="flat-nav-brand focus:outline-none"
          href={onNavigate ? '/' : '#top'}
          aria-label="Flame Head Home"
          onClick={(e) => {
            if (isMenuOpen) setIsMenuOpen(false);
            if (onNavigate) {
              e.preventDefault();
              onNavigate('/', '');
            }
          }}
        >
          <img
            src={mascotSvg}
            alt="Flame Head Mascot"
            width="40"
            height="48"
            className="flat-nav-logo transition-transform duration-300 hover:scale-105"
          />

          <span className="flat-nav-wordmark">FLAME HEAD</span>
        </a>

        {/* Right Controls: Clock, CTA button, Burger menu */}
        <div className="flat-nav-right">
          {/* IST Clock */}
          <div className="flat-nav-clock">
            {kochiTime}
            <span className="flat-nav-clock-city">IST</span>
          </div>

          {/* Connect CTA Button */}
          <div
            className="hidden sm:inline-flex items-center shrink-0"
            onClick={() => isMenuOpen && setIsMenuOpen(false)}
          >
            <RadialRevealButton
              label="Connect"
              link={onNavigate ? '/#contact' : '#contact'}
              newTab={false}
              onClick={(e) => {
                if (isMenuOpen) setIsMenuOpen(false);
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/', '#contact');
                }
              }}
              padding="11px 18px"
              rounded={100}
              border={{ borderWidth: 0, borderStyle: 'none', borderColor: 'transparent' }}
              colors={{
                fill: '#cf2c1c',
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
          </div>

          {/* Hamburger Button */}
          <button
            className={`flat-nav-burger ${isMenuOpen ? 'on' : ''} focus:outline-none`}
            id="bg"
            aria-label="menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="flat-nav-burger-line" />
            <span className="flat-nav-burger-line flat-nav-burger-line--mid" />
            <span className="flat-nav-burger-line" />
          </button>
        </div>
      </div>
    </header>
  );
}
