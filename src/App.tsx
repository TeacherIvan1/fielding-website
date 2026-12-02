import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutEditorialSection } from './components/AboutEditorialSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { DownloadGuideSection } from './components/DownloadGuideSection';
import { FloatingSocialRail } from './components/FloatingSocialRail';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { MenuOverlay } from './components/MenuOverlay';
import {
  ArticleDetailModal,
  FieldingAppPortalModal,
  NewsArchiveModal,
  SearchModal,
  TourAdmissionsModal,
} from './components/Modals';
import { NewsEventsCarousel } from './components/NewsEventsCarousel';
import { SplashScreen } from './components/SplashScreen';
import type { HeroSlide, NewsEventItem, PillarCard } from './types/portal';

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsEventItem | null>(null);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSlideAction = useCallback(
    (action: HeroSlide['ctaAction']) => {
      if (action === 'tour') {
        setTourOpen(true);
        return;
      }
      if (action === 'about') {
        scrollToSection('sobre-nosotros');
        return;
      }
      if (action === 'campus') {
        scrollToSection('video-institucional');
        return;
      }
      if (action === 'news') {
        scrollToSection('noticias-eventos');
        return;
      }
      if (action === 'admissions') {
        scrollToSection('admisiones');
      }
    },
    [scrollToSection]
  );

  const handlePillarSelect = useCallback(
    (card: PillarCard) => {
      if (card.actionType === 'tour') {
        setTourOpen(true);
        return;
      }
      if (card.actionType === 'portal') {
        setPortalOpen(true);
        return;
      }
      scrollToSection(card.targetSectionId);
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      {/* Skip to main content accessibility link */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-[#1b4e23] focus:text-white focus:px-4 focus:py-2.5 focus:font-heading focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider"
      >
        Ir al contenido principal
      </a>

      {/* 1. Institutional Splash Screen */}
      <SplashScreen visible={showSplash} onComplete={() => setShowSplash(false)} />

      {/* 2. Sticky Editorial Header */}
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onOpenSearch={() => {
          setMenuOpen(false);
          setSearchOpen(true);
        }}
        onOpenPortal={() => {
          setMenuOpen(false);
          setPortalOpen(true);
        }}
        onOpenTour={() => {
          setMenuOpen(false);
          setTourOpen(true);
        }}
      />

      {/* 9. Fullscreen 3-Column Overlay Menu */}
      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenTour={() => setTourOpen(true)}
        onOpenPortal={() => setPortalOpen(true)}
        onOpenNewsArchive={() => setArchiveOpen(true)}
      />

      {/* Main Institutional Flow */}
      <main id="contenido-principal">
        {/* 3. Full-Width Hero Carousel + 4 Overlapping Pillar Cards */}
        <HeroCarousel
          onSlideAction={handleSlideAction}
          onPillarSelect={handlePillarSelect}
        />

        {/* 4. Editorial "Sobre Nosotros" Split + 16:9 Institutional Video Player */}
        <AboutEditorialSection
          onOpenPortal={() => setPortalOpen(true)}
          onOpenTour={() => setTourOpen(true)}
        />

        {/* 5. Admissions Process Architectural Band */}
        <AdmissionsSection onOpenTour={() => setTourOpen(true)} />

        {/* 6. Featured News & Events Horizontal Card Carousel */}
        <NewsEventsCarousel
          onSelectArticle={(item) => setSelectedArticle(item)}
          onOpenArchive={() => setArchiveOpen(true)}
        />

        {/* 7. Free Download Institutional Guide with Open 3D Brochure */}
        <DownloadGuideSection />
      </main>

      {/* 8. Institutional Footer & Newsletter Subscription */}
      <Footer
        onOpenTour={() => setTourOpen(true)}
        onOpenPortal={() => setPortalOpen(true)}
        onOpenNewsArchive={() => setArchiveOpen(true)}
      />

      {/* Subtle Official Social Media Rail (Facebook, Instagram, TikTok — z-30, hidden on print) */}
      <FloatingSocialRail />

      {/* Functional Interactive Modals */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenTour={() => setTourOpen(true)}
        onOpenPortal={() => setPortalOpen(true)}
        onSelectArticle={(item) => setSelectedArticle(item)}
      />

      <TourAdmissionsModal open={tourOpen} onClose={() => setTourOpen(false)} />

      <FieldingAppPortalModal open={portalOpen} onClose={() => setPortalOpen(false)} />

      <ArticleDetailModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenTour={() => setTourOpen(true)}
      />

      <NewsArchiveModal
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        onSelectArticle={(item) => setSelectedArticle(item)}
      />
    </MotionConfig>
  );
}

export default App;
