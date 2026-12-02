import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, PILLAR_CARDS } from '../data/fieldingData';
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

  return (
    <section id="inicio" aria-label="Portada institucional del Colegio Fielding Bolivia" className="relative bg-white pb-14 lg:pb-20">
      {/* Full-width stage with centered main slide and subtle adjacent peeking slides (matching reference video) */}
      <div
        className="relative w-full overflow-hidden bg-white"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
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
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-editorial"
            />
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors" />
          </button>

          {/* Center Main Active Slide */}
          <div className="relative w-full lg:w-[84%] xl:w-[83%] shrink-0 h-[520px] sm:h-[560px] lg:h-[580px] xl:h-[620px] overflow-hidden bg-[#133818]">
            {/* Layered seamless crossfade slides (zero dark flash between transitions) */}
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
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              );
            })}
            {/* Balanced cinematic scrim ensuring AAA readability */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[2] bg-gradient-to-b from-black/40 via-black/35 to-black/75 pointer-events-none"
            />

            {/* Centered Hero Typography & CTA */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 sm:px-16 pb-16 sm:pb-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-4xl mx-auto"
                >
                  <p className="font-heading text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-white/95 drop-shadow-sm">
                    {currentSlide.eyebrow}
                  </p>

                  {activeIndex === 0 ? (
                    <h1 className="mt-3 font-heading text-3xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-extrabold uppercase tracking-[0.04em] leading-[1.06] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
                      {currentSlide.title}
                    </h1>
                  ) : (
                    <h2 className="mt-3 font-heading text-3xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-extrabold uppercase tracking-[0.04em] leading-[1.06] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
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

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onSlideAction(currentSlide.ctaAction)}
                      className="bg-[#d6a427] hover:bg-[#c0901b] active:scale-[0.985] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.16em] px-8 py-3.5 transition-all duration-200 shadow-lg"
                    >
                      {currentSlide.ctaLabel}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Side Carousel Arrow Controls (tablet/desktop sides to keep mobile typography unobstructed) */}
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

            {/* Bottom Controls: Numbered buttons (1–4) + Pause + Mobile Prev/Next */}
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

              {/* Compact Mobile Prev/Next Arrows cleanly parked at bottom-right */}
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
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-editorial"
            />
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors" />
          </button>
        </div>
      </div>

      {/* 4 Overlapping Pillar Quick-Access Cards (Directly under & overlapping hero bottom edge) */}
      <div className="relative z-20 max-w-[1160px] mx-auto px-4 sm:px-8 mt-5 sm:-mt-16 lg:-mt-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {PILLAR_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onPillarSelect(card)}
              className="group relative overflow-hidden bg-[#1b4e23] text-white min-h-[154px] sm:min-h-[168px] px-6 py-7 flex flex-col items-center justify-center text-center shadow-[0_12px_32px_rgba(19,56,24,0.18)] hover:-translate-y-1 transition-all duration-300 ease-editorial cursor-pointer"
            >
              {/* Subtle institutional photo backdrop that gains clarity gently on hover */}
              <img
                src={card.media.src}
                alt={card.media.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-35 group-hover:scale-105 transition-all duration-500 ease-editorial"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#1b4e23]/90 via-[#1b4e23]/85 to-[#133818]/95 group-hover:from-[#1b4e23]/80 group-hover:to-[#133818]/90 transition-colors duration-300"
              />

              {/* Gold top highlight bar on hover */}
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
