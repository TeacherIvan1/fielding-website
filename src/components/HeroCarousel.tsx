import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MessageCircle, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, PILLAR_CARDS, WHATSAPP_CONTACT_URL } from '../data/fieldingData';
import type { HeroSlide, PillarCard } from '../types/portal';

interface HeroCarouselProps {
  onSlideAction: (action: HeroSlide['ctaAction']) => void;
  onPillarSelect: (card: PillarCard) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onSlideAction,
  onPillarSelect,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const total = HERO_SLIDES.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const currentSlide = HERO_SLIDES[activeIndex];
  const prevSlide = HERO_SLIDES[prevIndex];
  const nextSlide = HERO_SLIDES[nextIndex];

  const goToSlide = useCallback(
    (index: number) => {
      const normalized = ((index % total) + total) % total;
      if (normalized === activeIndex) return;
      setActiveIndex(normalized);
    },
    [activeIndex, total]
  );

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, total]);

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

  return (
    <section
      id="inicio"
      aria-label="Portada institucional del Colegio Fielding Bolivia"
      className="relative bg-white pb-14 lg:pb-20"
    >
      {/* Full-width stage with centered main slide and subtle adjacent peeking slides */}
      <div
        className="relative w-full overflow-hidden bg-white"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex items-stretch justify-center gap-4 xl:gap-6">
          {/* Left Peeking Slide (Desktop) */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Diapositiva anterior: ${prevSlide.title}`}
            className="hidden lg:block relative w-[7%] xl:w-[7.5%] shrink-0 h-[540px] xl:h-[620px] overflow-hidden group cursor-pointer bg-[#133818]"
          >
            <img
              src={prevSlide.media.src}
              alt=""
              aria-hidden="true"
              style={{ objectPosition: prevSlide.media.objectPosition ?? 'center' }}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-editorial"
            />
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors" />
          </button>

          {/* Center Main Active Slide */}
          <div className="relative w-full lg:w-[84%] xl:w-[83%] shrink-0 h-[520px] sm:h-[560px] lg:h-[580px] xl:h-[620px] overflow-hidden bg-[#133818]">
            {HERO_SLIDES.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 transition-all duration-700 ease-editorial ${
                    isCurrent
                      ? 'opacity-100 scale-100 z-[1]'
                      : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={slide.media.src}
                    alt={slide.media.alt}
                    style={{ objectPosition: slide.media.objectPosition ?? 'center 28%' }}
                    className="w-full h-full object-cover"
                  />
                </div>
              );
            })}
            {/* Balanced cinematic scrim ensuring AAA readability */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[2] bg-gradient-to-b from-black/45 via-black/42 to-black/82 pointer-events-none"
            />

            {/* Centered Hero Typography & CTA */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 sm:px-16 pb-16 sm:pb-24">
              <motion.div
                key={currentSlide.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-4xl mx-auto"
              >
                  <p className="font-heading text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-white/95 drop-shadow-sm">
                    {currentSlide.eyebrow}
                  </p>

                  {activeIndex === 0 ? (
                    <h1 className="mt-3 font-heading text-3xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-extrabold uppercase tracking-[0.04em] leading-[1.06] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
                      {currentSlide.title}
                    </h1>
                  ) : (
                    <h2 className="mt-3 font-heading text-3xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-extrabold uppercase tracking-[0.04em] leading-[1.06] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
                      {currentSlide.title}
                    </h2>
                  )}

                  {currentSlide.motto ? (
                    <p className="mt-2 font-script text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#d6a427] drop-shadow-[0_3px_14px_rgba(0,0,0,0.55)]">
                      {currentSlide.motto}
                    </p>
                  ) : (
                    <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
                      {currentSlide.subtitle}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {currentSlide.ctaAction === 'whatsapp' ? (
                      <>
                        <a
                          href={WHATSAPP_CONTACT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#d6a427] hover:bg-[#c0901b] active:scale-[0.985] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.16em] px-8 py-3.5 inline-flex items-center gap-2 transition-all duration-200 shadow-lg"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>{currentSlide.ctaLabel}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => onSlideAction('about')}
                          className="bg-black/40 hover:bg-[#1b4e23] text-white border border-white/45 font-heading text-xs font-bold uppercase tracking-[0.16em] px-7 py-3.5 backdrop-blur-sm transition-all duration-200"
                        >
                          CONOCER MÁS
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSlideAction(currentSlide.ctaAction)}
                        className="bg-[#d6a427] hover:bg-[#c0901b] active:scale-[0.985] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.16em] px-8 py-3.5 transition-all duration-200 shadow-lg"
                      >
                        {currentSlide.ctaLabel}
                      </button>
                    )}
                  </div>
                </motion.div>
            </div>

            {/* Side Carousel Arrow Controls */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Diapositiva anterior"
              className="hidden sm:inline-flex absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 hover:bg-[#1b4e23]/90 text-white border border-white/30 items-center justify-center backdrop-blur-sm transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Siguiente diapositiva"
              className="hidden sm:inline-flex absolute right-4 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 hover:bg-[#1b4e23]/90 text-white border border-white/30 items-center justify-center backdrop-blur-sm transition-all duration-200"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Bottom Controls */}
            <div className="absolute inset-x-5 sm:inset-x-auto sm:left-10 lg:left-12 bottom-6 sm:bottom-24 lg:bottom-28 z-20 flex items-center justify-between sm:justify-start gap-2.5">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Ir a diapositiva ${slide.indexNumber}: ${slide.title}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`w-9 h-9 rounded-full font-heading text-xs font-bold tabular-nums transition-all duration-200 inline-flex items-center justify-center ${
                        isActive
                          ? 'bg-[#1b4e23]/90 text-white border-2 border-white shadow-md scale-105'
                          : 'bg-black/30 text-white/90 border border-white/45 hover:border-white hover:bg-black/50'
                      }`}
                    >
                      {slide.indexNumber}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
                  title={isPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
                  className="ml-1 w-9 h-9 rounded-full bg-black/30 hover:bg-black/55 text-white/90 border border-white/35 inline-flex items-center justify-center transition-colors"
                >
                  {isPaused ? <Play className="w-3.5 h-3.5 ml-0.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="flex sm:hidden items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Diapositiva anterior"
                  className="w-9 h-9 rounded-full bg-black/35 text-white border border-white/40 inline-flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente diapositiva"
                  className="w-9 h-9 rounded-full bg-black/35 text-white border border-white/40 inline-flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Peeking Slide (Desktop) */}
          <button
            type="button"
            onClick={goNext}
            aria-label={`Siguiente diapositiva: ${nextSlide.title}`}
            className="hidden lg:block relative w-[7%] xl:w-[7.5%] shrink-0 h-[540px] xl:h-[620px] overflow-hidden group cursor-pointer bg-[#133818]"
          >
            <img
              src={nextSlide.media.src}
              alt=""
              aria-hidden="true"
              style={{ objectPosition: nextSlide.media.objectPosition ?? 'center' }}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-editorial"
            />
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors" />
          </button>
        </div>
      </div>

      {/* 4 Overlapping Pillar Quick-Access Cards */}
      <div className="relative z-20 max-w-[1160px] mx-auto px-4 sm:px-8 mt-5 sm:-mt-16 lg:-mt-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {PILLAR_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onPillarSelect(card)}
              className="group relative overflow-hidden bg-[#1b4e23] text-white min-h-[154px] sm:min-h-[168px] px-6 py-7 flex flex-col items-center justify-center text-center shadow-[0_12px_32px_rgba(19,56,24,0.18)] hover:-translate-y-1 transition-all duration-300 ease-editorial cursor-pointer"
            >
              <img
                src={card.media.src}
                alt={card.media.alt}
                style={{ objectPosition: card.media.objectPosition ?? 'center 25%' }}
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-35 group-hover:scale-105 transition-all duration-500 ease-editorial"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#1b4e23]/90 via-[#1b4e23]/85 to-[#133818]/95 group-hover:from-[#1b4e23]/80 group-hover:to-[#133818]/90 transition-colors duration-300"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[#d6a427] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-editorial"
              />

              <div className="relative z-10 flex flex-col items-center">
                <span className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#9ac29d] group-hover:text-[#d6a427] transition-colors">
                  {card.category}
                </span>
                <span className="mt-3 text-xs sm:text-[13px] font-medium text-white/90">
                  {card.leadText}
                </span>
                <span className="mt-1 font-heading text-lg sm:text-[19px] font-extrabold uppercase tracking-[0.09em] text-white">
                  {card.featuredTitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
