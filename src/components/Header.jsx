import React, { useState, useEffect, useRef } from 'react';
import { useKochiClock } from '../hooks/useKochiClock';
import mascotSvg from '../assets/images/fh_mascot.svg';

export default function Header({ isMenuOpen, setIsMenuOpen, ready = true }) {
  const kochiTime = useKochiClock();
  const [isVisible, setIsVisible] = useState(true);
  const prevScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - prevScrollY.current;

      // Always show when near top of the page
      if (currentScrollY <= 40) {
        setIsVisible(true);
        prevScrollY.current = currentScrollY;
        return;
      }

      // Scrolling down -> slide up out of view
      if (diff > 8 && currentScrollY > 80) {
        if (!isMenuOpen) {
          setIsVisible(false);
        }
      }
      // Scrolling up -> slide entire pill bar down from top
      else if (diff < -8) {
        setIsVisible(true);
      }

      prevScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMenuOpen]);

  return (
    <header
      id="top"
      className="fixed top-3.5 sm:top-4 z-50 pointer-events-none"
      style={{
        left: 'max(var(--px), calc((100vw - 1440px) / 2))',
        width: 'min(calc(100vw - (var(--px) * 2)), 1380px)',
        maxWidth: '1380px',
      }}
    >
      <div
        className={`pill-bar select-none flex items-center justify-between overflow-hidden shadow-2xl ${
          ready && isVisible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          height: '66px',
          width: '100%',
          transform: ready && isVisible ? 'translateY(0)' : 'translateY(-110px)',
          opacity: ready && isVisible ? 1 : 0,
          transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s ease',
          padding: '0 16px 0 8px',
        }}
      >
        {/* Logo Group (Mascot Icon + Brand Text) */}
        <a
          className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0 focus:outline-none"
          href="#top"
          aria-label="Flame Head Home"
        >
          {/* Mascot container */}
          <div className="w-[64px] h-[64px] flex items-center justify-center flex-shrink-0">
            <img
              src={mascotSvg}
              alt="Flame Head Mascot"
              width="38"
              height="46"
              className="w-[34px] sm:w-[38px] h-auto object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Brand text */}
          <span
            className="font-bold tracking-tight text-[#FFF4E8] text-[clamp(24px,7.2vw,31px)] sm:text-[34px] leading-none whitespace-nowrap ml-1"
            style={{ fontFamily: '"LT Wave", sans-serif', fontWeight: 700 }}
          >
            FLAME HEAD
          </span>
        </a>

        {/* Right Controls: Clock, CTA button, Burger menu */}
        <div className="hr flex items-center gap-4 sm:gap-5 flex-shrink-0">
          {/* Kochi Clock */}
          <div
            className="clock text-right text-[13px] sm:text-[14.5px] leading-tight text-[#C2B8AD] hidden md:block"
            style={{ fontFamily: 'var(--label)' }}
          >
            {kochiTime}
            <br />
            <span className="text-[#827970] text-[12px]">Kochi</span>
          </div>

          {/* Start a Project Button */}
          <a
            className="btn btn-p rounded-full !h-[44px] !px-5 sm:!px-6 text-[13px] sm:text-[15px] font-medium tracking-wide shadow-md hover:scale-[1.02] transition-transform hidden sm:inline-flex"
            href="#contact"
          >
            Start a Project →
          </a>

          {/* Hamburger Button with visible icon */}
          <button
            className={`burger ${isMenuOpen ? 'on' : ''} !w-[44px] !h-[44px] flex flex-col items-center justify-center gap-[6px] focus:outline-none`}
            id="bg"
            aria-label="menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span
              className={`block h-[2.5px] w-[22px] sm:w-[24px] bg-[#FFF4E8] rounded-full transition-all duration-300 origin-center ${
                isMenuOpen ? 'translate-y-[8.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[2.5px] w-[22px] sm:w-[24px] bg-[#FFF4E8] rounded-full transition-all duration-200 ${
                isMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-[2.5px] w-[22px] sm:w-[24px] bg-[#FFF4E8] rounded-full transition-all duration-300 origin-center ${
                isMenuOpen ? '-translate-y-[8.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
