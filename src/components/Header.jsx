import React, { useState, useEffect, useRef } from 'react';
import { useKochiClock } from '../hooks/useKochiClock';
import mascotSvg from '../assets/images/fh_mascot.svg';

export default function Header({ isMenuOpen, setIsMenuOpen, ready = true }) {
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

  return (
    <header
      id="top"
      className={`select-none ${isScrolled ? 'is-scrolled' : ''} ${
        isMenuOpen ? 'menu-open' : ''
      } ${
        ready && isVisible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      style={{
        transform: ready && isVisible ? 'translateY(0)' : 'translateY(-74px)',
        opacity: ready && isVisible ? 1 : 0,
      }}
    >
      <div className="flat-nav-inner">
        {/* Logo Group (Mascot Icon + Brand Text) */}
        <a
          className="flat-nav-brand focus:outline-none"
          href="#top"
          aria-label="Flame Head Home"
          onClick={() => isMenuOpen && setIsMenuOpen(false)}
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
          {/* Kochi Clock */}
          <div className="flat-nav-clock">
            {kochiTime}
            <span className="flat-nav-clock-city">Kochi</span>
          </div>

          {/* Connect CTA Button */}
          <a
            className="flat-nav-cta hidden sm:inline-flex"
            href="#contact"
            onClick={() => isMenuOpen && setIsMenuOpen(false)}
          >
            Connect
          </a>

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
