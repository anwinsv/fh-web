import React, { useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { ActivePreloader, ACTIVE_PRELOADER } from './preloaders';
import Header from './components/Header';
import MenuOverlay from './components/MenuOverlay';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Process from './components/Process';
import ShowcaseTransition from './components/ShowcaseTransition';
import BrandShowcase from './components/BrandShowcase';
import Services from './components/Services';
import Contact from './components/Contact';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [heroClockDark, setHeroClockDark] = useState(true);
  const lenisRef = useRef(null);

  const handleHeroStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderDone = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const handleMenuNavigate = useCallback((href) => {
    setIsMenuOpen(false);
    requestAnimationFrame(() => {
      if (lenisRef.current) {
        lenisRef.current.start();
        if (href === '#top') {
          lenisRef.current.scrollTo(0);
        } else {
          const el = document.querySelector(href);
          if (el) lenisRef.current.scrollTo(el);
        }
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }, []);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.stop();

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (showPreloader || isMenuOpen) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [showPreloader, isMenuOpen]);

  return (
    <div
      className={`min-h-screen bg-[#141414] text-[#FFF4E8] selection:bg-[#E5372A] selection:text-[#FFF4E8]${
        showPreloader && ACTIVE_PRELOADER === 'load' ? ' pl-load-running' : ''
      }`}
    >
      {/* Initial Preloader Screen */}
      {showPreloader && (
        <ActivePreloader onHeroStart={handleHeroStart} onComplete={handlePreloaderDone} />
      )}

      {/* Navigation Header */}
      <Header
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        ready={heroReady}
        darkClock={heroClockDark}
        revealMode={
          ACTIVE_PRELOADER === 'load'
            ? 'split-handoff'
            : ACTIVE_PRELOADER === 'rise'
            ? 'fade'
            : 'drop'
        }
      />

      {/* Fullscreen Mobile/Desktop Overlay Menu */}
      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleMenuNavigate}
      />

      {/* Main Sections */}
      <main id="top">
        <Hero ready={heroReady} onClockToneChange={setHeroClockDark} />
        <Introduction />
        <Process />
        <ShowcaseTransition />
        <BrandShowcase />
        <Services />
        <Contact />
      </main>
    </div>
  );
}

