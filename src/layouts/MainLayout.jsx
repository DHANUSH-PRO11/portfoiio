import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import './MainLayout.css';
import { SiteHeader } from '../components/SiteHeader/SiteHeader';
import { ScrollIndicator } from '../components/ScrollIndicator/ScrollIndicator';
import { Footer } from '../components/Footer/Footer';

export function MainLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const [activeSection, setActiveSection] = useState('hero');
  const [theme, setTheme] = useState('dark');

  // Initialize Lenis Smooth Scrolling for buttery momentum
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Section Observer & Theme Switcher on Home Page
  useEffect(() => {
    if (!isHome) {
      setTheme('dark');
      return;
    }

    const sectionIds = ['hero', 'manifesto', 'parcours', 'toolkit', 'projects', 'contact'];

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.4;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(id);
            // In Guillaume Zhu, Manifesto and Projects have cream background
            if (id === 'manifesto' || id === 'projects') {
              setTheme('cream');
            } else {
              setTheme('dark');
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={`site-layout ${isHome ? 'is-home' : ''} theme-${theme}`}>
      {/* Floating Capsule Header */}
      <SiteHeader activeSection={activeSection} theme={theme} />

      {/* Left-side Vertical Scroll Indicator (Home Page) */}
      {isHome && <ScrollIndicator activeSection={activeSection} theme={theme} />}

      <main className="site-main" id="main-content">
        <Outlet />
      </main>

      {/* Standard footer only for subpages (Home page has its own signature NextFooter) */}
      {!isHome && <Footer />}
    </div>
  );
}

export default MainLayout;
