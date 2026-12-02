import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Globe2,
  HeartHandshake,
  Laptop,
  Leaf,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import {
  EDUCATIONAL_APPROACH,
  EDUCATIONAL_APPROACH_SUMMARY,
  EXTRACURRICULAR_CLUBS,
  INSTITUTION_INFO,
  MEDIA_ASSETS,
  MISSION_VISION_VALUES,
  VIDEO_CHAPTERS,
} from '../data/fieldingData';
import type { EducationalPillar, ExtracurricularClub } from '../types/portal';
import { FieldingLogo } from './FieldingLogo';

interface AboutEditorialSectionProps {
  onOpenPortal: () => void;
  onOpenTour: () => void;
}

type AboutTabId = 'enfoque' | 'valores' | 'clubes';

const APPROACH_ICONS: Record<
  EducationalPillar['icon'],
  React.ComponentType<{ className?: string }>
> = {
  projects: Lightbulb,
  social: HeartHandshake,
  tech: Laptop,
};

const CLUB_ICONS: Record<
  ExtracurricularClub['icon'],
  React.ComponentType<{ className?: string }>
> = {
  code: Code2,
  language: Globe2,
  robotics: Cpu,
  eco: Leaf,
  sports: Trophy,
};

export const AboutEditorialSection: React.FC<AboutEditorialSectionProps> = ({
  onOpenPortal,
  onOpenTour,
}) => {
  const [activeTab, setActiveTab] = useState<AboutTabId>('enfoque');
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [chapterIndex, setChapterIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isVideoActive || !isPlaying) return;
    const timer = window.setInterval(() => {
      setChapterIndex((prev) => (prev + 1) % VIDEO_CHAPTERS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isVideoActive, isPlaying]);

  const currentChapter = VIDEO_CHAPTERS[chapterIndex];

  const handleStartVideo = () => {
    setIsVideoActive(true);
    setIsPlaying(true);
  };

  const handleScrollToPillars = () => {
    const el = document.getElementById('enfoque-educativo');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="sobre-nosotros" className="relative bg-[#FAFAF0]">
      {/* Vertical Gold Architectural Margin Accent Line (matching reference frame_007) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-8 xl:left-14 top-0 bottom-0 w-[3px] bg-[#d6a427]"
      />

      {/* Part 1: Asymmetric Editorial Split */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-start">
        {/* Left Editorial Title Column */}
        <div className="lg:col-span-4 px-6 sm:px-10 lg:pl-20 xl:pl-24 lg:pr-10 pt-14 sm:pt-16 lg:pt-20 pb-8 lg:pb-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#0f172a]">
            SOBRE NOSOTROS
          </p>

          <h2 className="mt-5 font-heading text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-semibold leading-[1.14] tracking-[-0.02em] text-[#0f172a]">
            Una Comunidad de{' '}
            <span className="text-[#266b31]">Formación, Aprendizaje</span> y{' '}
            <span className="text-[#266b31]">Vida</span>
          </h2>

          <p className="mt-5 text-sm text-[#334155] leading-relaxed lg:hidden">
            {INSTITUTION_INFO.levels} en Sucre, Bolivia.
          </p>
        </div>

        {/* Right Full-Bleed Panoramic Photo + L-Border + Explanatory Block */}
        <div className="lg:col-span-8">
          {/* Panoramic photograph with signature institutional L-shaped border (left + bottom) */}
          <div className="relative pl-4 sm:pl-8 lg:pl-0 pr-0">
            <div className="relative overflow-hidden border-l-[10px] border-b-[10px] border-[#266b31] bg-[#133818]">
              <img
                src={MEDIA_ASSETS.aboutCommunity.src}
                alt={MEDIA_ASSETS.aboutCommunity.alt}
                loading="lazy"
                className="w-full aspect-[16/10] max-h-[540px] object-cover object-center transition-transform duration-700 ease-editorial hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Explanatory copy + Solid Fielding Gold CTA button (aligned beneath right photo) */}
          <div className="px-6 sm:px-10 lg:px-16 pt-10 pb-12 lg:pt-14 lg:pb-16 max-w-2xl">
            <p className="text-[15px] sm:text-base text-[#334155] leading-[1.75]">
              En el <strong>Colegio Fielding Bolivia</strong> entendemos que una institución
              educativa sobresaliente evoluciona constantemente para preparar a cada estudiante
              para la vida real. Nuestro enfoque pedagógico integra metodologías STEAM, conciencia
              ambiental, enseñanza transversal del idioma inglés por niveles MCER y seguimiento
              familiar transparente con Fielding App.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleScrollToPillars}
                className="bg-[#d6a427] hover:bg-[#c0901b] active:scale-[0.985] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.16em] px-10 py-4 transition-all duration-200"
              >
                SABER MÁS
              </button>

              <button
                type="button"
                onClick={onOpenPortal}
                className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#1b4e23] hover:text-[#266b31] px-4 py-3 editorial-underline"
              >
                EXPLORAR FIELDING APP
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Part 1.5: Rescued Institutional Dossier — Enfoque Educativo, Valores y Clubes Extracurriculares */}
      <div
        id="enfoque-educativo"
        className="scroll-mt-24 max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-20 xl:pl-24 lg:pr-14 pb-16 lg:pb-20"
      >
        <div className="bg-white border border-[#C8CDD2]/75 p-6 sm:p-10 lg:p-12">
          {/* Editorial Tab Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#C8CDD2]/60">
            <div>
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#266b31]">
                PROPUESTA ACADÉMICA E IDENTIDAD
              </p>
              <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-[#0f172a]">
                Enfoque Educativo, <span className="text-[#266b31]">Valores</span> y Clubes
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Secciones de la propuesta académica del Colegio Fielding Bolivia"
              className="flex flex-wrap gap-2"
            >
              {(
                [
                  { id: 'enfoque', label: 'Enfoque Educativo' },
                  { id: 'valores', label: 'Misión y Valores' },
                  { id: 'clubes', label: 'Clubes y Actividades' },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`font-heading text-[11px] font-bold uppercase tracking-[0.14em] px-5 py-3 border transition-all duration-200 ${
                      isActive
                        ? 'bg-[#1b4e23] text-white border-[#1b4e23]'
                        : 'bg-[#FAFAF0] text-[#334155] border-[#C8CDD2]/80 hover:border-[#266b31] hover:text-[#1b4e23]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'enfoque' && (
              <motion.div
                key="tab-enfoque"
                role="tabpanel"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed mb-5">
                    {EDUCATIONAL_APPROACH_SUMMARY}
                  </p>

                  {EDUCATIONAL_APPROACH.map((pillar) => {
                    const Icon = APPROACH_ICONS[pillar.icon];
                    return (
                      <div
                        key={pillar.id}
                        className="flex items-start gap-4 bg-[#FAFAF0] border border-[#C8CDD2]/65 p-5 hover:border-[#266b31]/70 transition-colors"
                      >
                        <div className="w-11 h-11 bg-[#1b4e23] text-[#d6a427] inline-flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-heading text-sm sm:text-base font-bold text-[#0f172a]">
                            {pillar.title}
                          </h4>
                          <p className="mt-1 text-xs sm:text-[13.5px] text-[#334155] leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden border-l-[6px] border-b-[6px] border-[#266b31] bg-[#133818]">
                    <img
                      src={MEDIA_ASSETS.enfoqueSteam.src}
                      alt={MEDIA_ASSETS.enfoqueSteam.alt}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover"
                    />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#266b31]">
                      Metodología STEAM • Inicial, Primaria y Secundaria
                    </span>
                    <button
                      type="button"
                      onClick={onOpenTour}
                      className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#1b4e23] hover:text-[#266b31] editorial-underline"
                    >
                      Agendar visita →
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'valores' && (
              <motion.div
                key="tab-valores"
                role="tabpanel"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-4 bg-[#FAFAF0] border border-[#C8CDD2]/65 p-6">
                  <p className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#266b31]">
                    MISIÓN
                  </p>
                  <p className="mt-3 text-sm text-[#334155] leading-[1.75]">
                    {MISSION_VISION_VALUES.mission}
                  </p>
                </div>

                <div className="lg:col-span-4 bg-[#FAFAF0] border border-[#C8CDD2]/65 p-6">
                  <p className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#266b31]">
                    VISIÓN
                  </p>
                  <p className="mt-3 text-sm text-[#334155] leading-[1.75]">
                    {MISSION_VISION_VALUES.vision}
                  </p>
                </div>

                <div className="lg:col-span-4 bg-[#1b4e23] text-white p-6 flex flex-col justify-between">
                  <div>
                    <p className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#d6a427]">
                      NUESTROS VALORES
                    </p>
                    <ul className="mt-4 space-y-3">
                      {MISSION_VISION_VALUES.values.map((val) => (
                        <li key={val} className="flex items-center gap-3 text-sm text-[#FAFAF0]">
                          <CheckCircle2 className="w-4 h-4 text-[#d6a427] shrink-0" />
                          <span className="font-medium">{val}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-6 pt-4 border-t border-white/15 font-script text-xl font-bold text-[#d6a427]">
                    {INSTITUTION_INFO.motto}
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'clubes' && (
              <motion.div
                key="tab-clubes"
                role="tabpanel"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="pt-8"
              >
                <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed max-w-3xl mb-6">
                  Ofrecemos una variada agenda de clubes y actividades extracurriculares diseñadas
                  para potenciar las habilidades tecnológicas, lingüísticas, ecológicas, deportivas
                  y culturales de nuestros estudiantes.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {EXTRACURRICULAR_CLUBS.map((club) => {
                    const Icon = CLUB_ICONS[club.icon];
                    return (
                      <div
                        key={club.id}
                        className="bg-[#FAFAF0] border border-[#C8CDD2]/70 hover:border-[#266b31] p-6 transition-colors flex flex-col"
                      >
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span className="w-10 h-10 bg-[#d6a427] text-[#112e16] inline-flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </span>
                          <span className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#266b31]">
                            {club.category}
                          </span>
                        </div>
                        <h4 className="font-heading text-sm font-extrabold uppercase tracking-wide text-[#0f172a]">
                          {club.name}
                        </h4>
                        <p className="mt-2 text-xs sm:text-[13.5px] text-[#334155] leading-relaxed flex-1">
                          {club.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Part 2: Institutional 16:9 Video Player Showcase (matching frame_009) */}
      <div id="video-institucional" className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8">
          <div className="relative w-full aspect-video overflow-hidden bg-[#133818] shadow-[0_24px_60px_rgba(19,56,24,0.16)]">
            {!isVideoActive ? (
              /* Poster state before clicking Play */
              <div className="relative w-full h-full group">
                <img
                  src={MEDIA_ASSETS.videoPoster.src}
                  alt={MEDIA_ASSETS.videoPoster.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.025]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#133818]/85 via-black/35 to-black/55"
                />

                {/* Top video header bar matching reference player */}
                <div className="absolute top-0 inset-x-0 p-4 sm:p-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white p-1.5 shadow-sm shrink-0">
                      <FieldingLogo variant="emblem" size="sm" className="w-full h-full" />
                    </div>
                    <div className="text-left">
                      <p className="font-heading text-xs sm:text-base font-bold text-white leading-tight drop-shadow-xs">
                        {INSTITUTION_INFO.name} — {INSTITUTION_INFO.anniversaryLabel} Formando para la Vida
                      </p>
                      <p className="text-[11px] sm:text-xs text-white/80">
                        {INSTITUTION_INFO.city} • Video Institucional
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block font-heading text-[11px] font-bold uppercase tracking-[0.18em] bg-[#1b4e23]/90 text-[#d6a427] border border-[#d6a427]/50 px-3 py-1.5">
                    03:00 • HD
                  </span>
                </div>

                {/* Center Emblematic Play Trigger */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                  <p className="hidden sm:block font-heading text-xs font-bold uppercase tracking-[0.26em] text-[#d6a427] mb-3">
                    {INSTITUTION_INFO.anniversarySub}
                  </p>
                  <button
                    type="button"
                    onClick={handleStartVideo}
                    aria-label="Reproducir presentación institucional del Colegio Fielding Bolivia"
                    className="group/play relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#d6a427] hover:bg-[#e1b138] text-[#112e16] inline-flex items-center justify-center shadow-[0_14px_38px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-editorial hover:scale-105 active:scale-95"
                  >
                    <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-current ml-1" />
                  </button>
                  <span className="mt-4 font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white drop-shadow">
                    VER RECORRIDO INSTITUCIONAL
                  </span>
                </div>

                {/* Bottom subtle caption strip */}
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6">
                  <span className="inline-flex items-center gap-2 bg-black/70 text-white font-heading text-[11px] font-semibold tracking-wider px-4 py-2 backdrop-blur-sm">
                    4 CAPÍTULOS • COMUNIDAD FIELDING
                  </span>
                </div>
              </div>
            ) : (
              /* Active Interactive Institutional Reel Showcase */
              <div className="relative w-full h-full bg-[#0e2612]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentChapter.id}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={currentChapter.media.src}
                      alt={currentChapter.media.alt}
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/50"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Top bar with chapter counter & close to poster */}
                <div className="absolute top-0 inset-x-0 p-4 sm:p-6 flex items-center justify-between gap-4 z-10">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] bg-[#d6a427] text-[#112e16] px-3 py-1 tabular-nums">
                      CAPÍTULO {chapterIndex + 1} / {VIDEO_CHAPTERS.length}
                    </span>
                    <span className="font-heading text-xs font-semibold text-white/90 tabular-nums">
                      {currentChapter.durationLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setIsVideoActive(false);
                      setChapterIndex(0);
                    }}
                    className="inline-flex items-center gap-1.5 bg-black/55 hover:bg-black/80 text-white font-heading text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Portada</span>
                  </button>
                </div>

                {/* Bottom Editorial Subtitles + Accessible Controls */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-7 z-10">
                  <div className="max-w-3xl mb-4">
                    <h3 className="font-heading text-lg sm:text-2xl font-bold text-white">
                      {currentChapter.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-white/90 leading-relaxed">
                      {currentChapter.caption}
                    </p>
                  </div>

                  {/* Chapter progress bars */}
                  <div className="grid grid-cols-4 gap-2 mb-4" role="tablist" aria-label="Capítulos del video">
                    {VIDEO_CHAPTERS.map((chap, idx) => (
                      <button
                        key={chap.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === chapterIndex}
                        aria-label={`Ir al capítulo ${idx + 1}: ${chap.title}`}
                        onClick={() => setChapterIndex(idx)}
                        className="h-2 bg-white/25 overflow-hidden hover:bg-white/40 transition-colors"
                      >
                        <span
                          className={`block h-full transition-all duration-300 ${
                            idx < chapterIndex
                              ? 'w-full bg-[#9ac29d]'
                              : idx === chapterIndex
                              ? 'w-full bg-[#d6a427]'
                              : 'w-0'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        aria-label={isPlaying ? 'Pausar presentación' : 'Reproducir presentación'}
                        className="w-10 h-10 rounded-full bg-[#d6a427] hover:bg-[#c0901b] text-[#112e16] inline-flex items-center justify-center transition-colors"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setChapterIndex(
                            (prev) => (prev - 1 + VIDEO_CHAPTERS.length) % VIDEO_CHAPTERS.length
                          )
                        }
                        aria-label="Capítulo anterior"
                        className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white inline-flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setChapterIndex((prev) => (prev + 1) % VIDEO_CHAPTERS.length)
                        }
                        aria-label="Siguiente capítulo"
                        className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white inline-flex items-center justify-center transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-white/80">
                      {isPlaying ? 'Reproduciendo' : 'En pausa'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
