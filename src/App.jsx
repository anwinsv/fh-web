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
import WachiniCaseStudy from './components/WachiniCaseStudy';

const isWachiniPath = (p) => p === '/cases/wachini' || p === '/cases/wachini/';

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname || '/');
  const isWachiniPage = isWachiniPath(pathname);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPreloader, setShowPreloader] = useState(() => !isWachiniPath(window.location.pathname));
  const [heroReady, setHeroReady] = useState(() => isWachiniPath(window.location.pathname));
  const [heroClockDark, setHeroClockDark] = useState(true);
  const lenisRef = useRef(null);
  const pendingHashRef = useRef('');

  const handleHeroStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderDone = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const scrollToTarget = useCallback((hash) => {
    if (hash && hash !== '#top') {
      const el = document.querySelector(hash);
      if (el) {
        if (lenisRef.current) lenisRef.current.scrollTo(el, { immediate: true });
        else el.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, []);

  const navigate = useCallback(
    (to, hash = '') => {
      setIsMenuOpen(false);
      const nextUrl = `${to}${hash}`;
      const changingPath = window.location.pathname !== to;

      if (changingPath) {
        pendingHashRef.current = hash;
        window.history.pushState({}, '', nextUrl);
        setShowPreloader(false);
        setHeroReady(true);
        setPathname(to);
        return;
      }

      if (hash) window.history.replaceState({}, '', nextUrl);
      requestAnimationFrame(() => {
        if (lenisRef.current) {
          lenisRef.current.start();
          if (hash === '#top' || !hash) {
            lenisRef.current.scrollTo(0);
          } else {
            const el = document.querySelector(hash);
            if (el) lenisRef.current.scrollTo(el);
          }
        } else if (hash) {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    },
    []
  );

  const handleMenuNavigate = useCallback(
    (href) => {
      if (isWachiniPage) {
        navigate('/', href === '#top' ? '' : href);
      } else {
        navigate('/', href);
      }
    },
    [isWachiniPage, navigate]
  );

  // Sync browser Back / Forward navigation
  useEffect(() => {
    const onPopState = () => {
      const nextPath = window.location.pathname || '/';
      pendingHashRef.current = window.location.hash || '';
      setShowPreloader(false);
      setHeroReady(true);
      setPathname(nextPath);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll to top or pending hash cleanly after route commit
  useEffect(() => {
    const hash = pendingHashRef.current;
    pendingHashRef.current = '';
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        lenisRef.current?.resize();
        scrollToTarget(hash);
        ScrollTrigger.refresh();
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [pathname, scrollToTarget]);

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
      {/* Initial Preloader Screen (landing page only) */}
      {!isWachiniPage && showPreloader && (
        <ActivePreloader onHeroStart={handleHeroStart} onComplete={handlePreloaderDone} />
      )}

      {/* Shared Navigation Header across landing and case study pages */}
      <Header
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        ready={heroReady}
        darkClock={isWachiniPage ? false : heroClockDark}
        onNavigate={isWachiniPage ? navigate : undefined}
        revealMode={
          isWachiniPage
            ? 'fade'
            : ACTIVE_PRELOADER === 'load'
            ? 'split-handoff'
            : ACTIVE_PRELOADER === 'rise'
            ? 'fade'
            : 'drop'
        }
      />

      {/* Shared Fullscreen Overlay Menu */}
      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleMenuNavigate}
      />

      {/* Route View */}
      {isWachiniPage ? (
        <WachiniCaseStudy onNavigate={navigate} />
      ) : (
        <main id="top">
          <Hero ready={heroReady} onClockToneChange={setHeroClockDark} />
          <Introduction />
          <Process />
          <ShowcaseTransition />
          <BrandShowcase onOpenCase={(slug) => navigate(`/cases/${slug}`)} />
          <Services />
          <Contact />
        </main>
      )}
    </div>
  );
}

