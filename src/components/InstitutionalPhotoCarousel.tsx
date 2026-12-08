import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { INSTITUTIONAL_CAROUSEL_SLIDES } from '../data/fieldingData';

export const InstitutionalPhotoCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const slides = INSTITUTIONAL_CAROUSEL_SLIDES;
  const total = slides.length;
  const currentSlide = slides[activeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleSelect = (idx: number) => {
    setActiveIndex(((idx % total) + total) % total);
  };

  useEffect(() => {
    if (isPaused || isHovered || !isInView || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5800);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, isInView, prefersReducedMotion, total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 45) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <div
      ref={sectionRef}
      id="vida-institucional"
      className="scroll-mt-24 bg-white py-14 sm:py-18 lg:py-22 border-t border-[#C8CDD2]/45"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* Clean Editorial Carousel Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#266b31]">
              VIDA INSTITUCIONAL • GESTIÓN 2026
            </p>
            <h3 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.015em] text-[#0f172a]">
              Nuestra Comunidad en <span className="text-[#266b31]">Imágenes Reales</span>
            </h3>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="font-heading text-xs font-bold text-[#1b4e23] bg-[#FAFAF0] border border-[#C8CDD2]/80 px-3.5 py-2 tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Reanudar carrusel automático' : 'Pausar carrusel automático'}
              title={isPaused ? 'Reanudar presentación' : 'Pausar presentación'}
              className="w-11 h-11 rounded-full border border-[#C8CDD2] hover:border-[#266b31] bg-[#FAFAF0] hover:bg-[#1b4e23] text-[#1b4e23] hover:text-white inline-flex items-center justify-center transition-colors"
            >
              {isPaused ? <Play className="w-4 h-4 ml-0.5" /> : <Pause className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Main Interactive Panoramic Stage */}
        <div
          role="region"
          aria-roledescription="carrusel"
          aria-label="Galería fotográfica institucional Gestión 2026"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsHovered(true)}
          onBlurCapture={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full h-[380px] sm:h-[480px] lg:h-[560px] overflow-hidden bg-[#133818] border border-[#C8CDD2]/60 shadow-[0_22px_54px_rgba(19,56,24,0.16)] select-none"
        >
          {/* Layered Crossfade + Subtle Ken Burns Effect */}
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const shouldAnimateKenBurns = isActive && !prefersReducedMotion && !isPaused && !isHovered;
            return (
              <motion.div
                key={slide.id}
                aria-hidden={!isActive}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: shouldAnimateKenBurns ? 1.07 : 1,
                }}
                transition={{
                  opacity: { duration: prefersReducedMotion ? 0.1 : 0.75, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: shouldAnimateKenBurns ? 6.2 : 0.6, ease: 'linear' },
                }}
                className={`absolute inset-0 ${isActive ? 'z-[1]' : 'z-0 pointer-events-none'}`}
              >
                <img
                  src={slide.media.src}
                  alt={slide.media.alt}
                  style={{ objectPosition: slide.media.objectPosition ?? 'center 30%' }}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            );
          })}

          {/* Editorial Readability Gradient Scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[2] bg-gradient-to-t from-[#091c0d]/95 via-[#091c0d]/55 to-black/35 pointer-events-none"
          />

          {/* Top-left Event Pill & Pause Status */}
          <div className="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-7 z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 bg-[#1b4e23]/90 backdrop-blur-sm text-[#d6a427] border border-[#d6a427]/45 font-heading text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] px-3.5 py-1.5">
              {slideBadgeText(currentSlide.eventLabel)}
            </span>

            <span className="hidden sm:inline-flex items-center gap-1.5 bg-black/50 backdrop-blur-sm text-white/95 font-heading text-[10px] font-semibold uppercase tracking-[0.14em] px-3 py-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#9ac29d]" />
              {currentSlide.dateLabel}
            </span>
          </div>

          {/* Side Prev/Next Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Fotografía anterior"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#1b4e23] text-white border border-white/35 inline-flex items-center justify-center backdrop-blur-sm transition-all duration-200 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Siguiente fotografía"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#1b4e23] text-white border border-white/35 inline-flex items-center justify-center backdrop-blur-sm transition-all duration-200 active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom Caption + Interactive Indicators */}
          <div className="absolute bottom-0 inset-x-0 z-10 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl"
              >
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#9ac29d]">
                  {currentSlide.category}
                </p>
                <h4 className="mt-1 font-heading text-lg sm:text-2xl font-bold text-white leading-snug">
                  {currentSlide.title}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-white/90 leading-relaxed">
                  {currentSlide.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Dot / Pill Indicators */}
            <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label="Seleccionar fotografía">
              {slides.map((s, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Ver ${s.eventLabel}`}
                    title={s.eventLabel}
                    onClick={() => handleSelect(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'w-8 bg-[#d6a427]'
                        : 'w-2.5 bg-white/45 hover:bg-white/80'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Selectable Thumbnail Strip */}
        <div
          className="mt-4 flex items-stretch gap-3 overflow-x-auto pb-2 no-scrollbar"
          aria-label="Miniaturas de eventos reales 2026"
        >
          {slides.map((s, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`Mostrar fotografía de ${s.eventLabel}`}
                className={`group shrink-0 w-36 sm:w-44 text-left border transition-all duration-200 overflow-hidden ${
                  isSelected
                    ? 'border-[#266b31] ring-2 ring-[#266b31]/30 bg-[#FAFAF0]'
                    : 'border-[#C8CDD2]/75 bg-white hover:border-[#266b31]/70 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="relative h-20 overflow-hidden bg-[#133818]">
                  <img
                    src={s.media.src}
                    alt={s.eventLabel}
                    style={{ objectPosition: s.media.objectPosition ?? 'center 28%' }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[#d6a427]"
                    />
                  )}
                </div>
                <div className="px-2.5 py-2">
                  <span className="block font-heading text-[10px] font-bold text-[#0f172a] truncate">
                    {s.eventLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

function slideBadgeText(label: string): string {
  return label;
}
