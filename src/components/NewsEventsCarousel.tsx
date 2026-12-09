import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NEWS_EVENTS } from '../data/fieldingData';
import type { NewsEventItem } from '../types/portal';

interface NewsEventsCarouselProps {
  onSelectArticle: (item: NewsEventItem) => void;
  onOpenArchive: () => void;
}

export const NewsEventsCarousel: React.FC<NewsEventsCarouselProps> = ({
  onSelectArticle,
  onOpenArchive,
}) => {
  const [startIndex, setStartIndex] = useState(0);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(NEWS_EVENTS[0].id);
  const [cardsPerView, setCardsPerView] = useState<1 | 2>(2);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => {
      const perView: 1 | 2 = mq.matches ? 1 : 2;
      setCardsPerView(perView);
      setStartIndex((prev) => Math.min(prev, Math.max(0, NEWS_EVENTS.length - perView)));
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const total = NEWS_EVENTS.length;
  const maxStart = Math.max(0, total - cardsPerView);
  const stepPercent = 100 / cardsPerView;

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  return (
    <section id="noticias-eventos" className="relative bg-[#FAFAF0] py-20 lg:py-28 overflow-hidden">
      {/* Vertical Light Green Margin Accent Rule */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-8 xl:left-14 top-0 bottom-0 w-[3px] bg-[#9ac29d]"
      />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-20 xl:pl-24 lg:pr-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Summary Column */}
          <div className="lg:col-span-4 lg:pr-6">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#0f172a]">
              NOTICIAS Y EVENTOS • GESTIÓN 2026
            </p>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[40px] font-semibold leading-[1.14] tracking-[-0.02em] text-[#0f172a]">
              Noticias y eventos <span className="text-[#266b31]">destacados</span>
            </h2>
            <p className="mt-6 text-[15px] text-[#334155] leading-[1.75]">
              Resumen fotográfico de las principales actividades escolares de la Gestión 2026:
              VI Aniversario, Olimpiadas Científicas FICAM, Torneo MSTRONIC, Recicla Emprende,
              Fielding's Oscar y la visita al Biocentro CEFIR VERA en Yotala.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenArchive}
                className="bg-white hover:bg-[#1b4e23] text-[#0f172a] hover:text-white border border-[#C8CDD2] hover:border-[#1b4e23] font-heading text-xs font-bold uppercase tracking-[0.16em] px-9 py-4 transition-all duration-200 ease-editorial"
              >
                VER TODOS LOS EVENTOS
              </button>
            </div>
          </div>

          {/* Right Horizontal Card Carousel */}
          <div className="lg:col-span-8 min-w-0">
            <div className="overflow-hidden pb-5 sm:-mr-6">
              <div
                className="flex transition-transform duration-500 ease-editorial"
                style={{
                  transform: `translate3d(-${startIndex * stepPercent}%, 0, 0)`,
                }}
              >
                {NEWS_EVENTS.map((item) => {
                  const isHighlighted = hoveredCardId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="w-full sm:w-1/2 shrink-0 pr-3 sm:pr-7 box-border"
                    >
                      <article
                        onMouseEnter={() => setHoveredCardId(item.id)}
                        onFocus={() => setHoveredCardId(item.id)}
                        className="relative h-full group"
                      >
                        {/* Signature deep institutional green offset plate revealed smoothly on hover/active */}
                        <div
                          aria-hidden="true"
                          className={`absolute inset-0 bg-[#1b4e23] transition-all duration-300 ease-editorial pointer-events-none ${
                            isHighlighted
                              ? 'translate-x-2.5 translate-y-2.5 opacity-100'
                              : 'translate-x-0 translate-y-0 opacity-0'
                          }`}
                        />

                        {/* Card Foreground Surface */}
                        <div className="relative z-10 bg-white border border-[#C8CDD2]/55 h-full flex flex-col transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5">
                          {/* Image Header with Frosted Category Pill */}
                          <button
                            type="button"
                            onClick={() => onSelectArticle(item)}
                            className="relative block w-full aspect-[16/10] overflow-hidden bg-[#133818] text-left cursor-pointer"
                          >
                            <img
                              src={item.media.src}
                              alt={item.media.alt}
                              decoding="async"
                              style={{ objectPosition: item.media.objectPosition ?? 'center 25%' }}
                              className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.035]"
                            />
                            <span
                              className={`absolute top-4 left-4 font-heading text-[10px] font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full backdrop-blur-md ${
                                item.kind === 'NOTICIA'
                                  ? 'bg-white/90 text-[#1b4e23]'
                                  : 'bg-[#d6a427]/95 text-[#112e16]'
                              }`}
                            >
                              {item.kind}
                            </span>
                          </button>

                          {/* Card Body */}
                          <div className="p-6 sm:p-7 flex-1 flex flex-col">
                            {/* Framed Calendar Date Badge */}
                            <div className="inline-flex flex-col items-center justify-center self-start border border-[#C8CDD2] rounded-[3px] px-3.5 py-2 mb-5 bg-white">
                              <span className="font-heading text-[9px] font-bold uppercase tracking-[0.14em] text-[#334155]">
                                {item.month}
                              </span>
                              <span className="font-heading text-2xl font-bold text-[#0f172a] leading-none mt-1 tabular-nums">
                                {item.day}
                              </span>
                            </div>

                            <h3 className="font-heading text-sm sm:text-[15px] font-bold uppercase tracking-[0.03em] leading-snug text-[#0f172a]">
                              <button
                                type="button"
                                onClick={() => onSelectArticle(item)}
                                className="text-left hover:text-[#266b31] transition-colors"
                              >
                                {item.title}
                              </button>
                            </h3>

                            <p className="mt-3 text-xs sm:text-[13.5px] text-[#334155] leading-relaxed flex-1">
                              {item.excerpt}
                            </p>

                            <div className="mt-5 pt-2">
                              <button
                                type="button"
                                onClick={() => onSelectArticle(item)}
                                className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#266b31] hover:text-[#1b4e23] editorial-underline"
                              >
                                LEER MÁS
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Circular Carousel Navigation Controls */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Noticias anteriores"
                  className="w-11 h-11 rounded-full border border-[#C8CDD2] bg-white hover:border-[#266b31] hover:text-[#266b31] text-[#0f172a] inline-flex items-center justify-center transition-all duration-200 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Siguientes noticias"
                  className="w-11 h-11 rounded-full border border-[#266b31] bg-white hover:bg-[#266b31] hover:text-white text-[#266b31] inline-flex items-center justify-center transition-all duration-200 active:scale-95"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {Array.from({ length: maxStart + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setStartIndex(idx)}
                    aria-label={`Mostrar grupo de noticias ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === startIndex
                        ? 'w-7 bg-[#266b31]'
                        : 'w-2 bg-[#C8CDD2] hover:bg-[#9ac29d]'
                    }`}
                  />
                ))}
                <span className="ml-2 font-heading text-xs font-semibold text-[#334155] tabular-nums">
                  {String(startIndex + 1).padStart(2, '0')} / {String(maxStart + 1).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
