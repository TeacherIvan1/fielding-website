import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Globe2,
  HeartHandshake,
  Laptop,
  Leaf,
  Lightbulb,
  MessageCircle,
  Trophy,
} from 'lucide-react';
import {
  ACADEMIC_LEVELS,
  EDUCATIONAL_APPROACH,
  EDUCATIONAL_APPROACH_SUMMARY,
  EXTRACURRICULAR_CLUBS,
  INSTITUTION_INFO,
  MEDIA_ASSETS,
  MISSION_VISION_VALUES,
  WHATSAPP_CONTACT_URL,
} from '../data/fieldingData';
import type { EducationalPillar, ExtracurricularClub } from '../types/portal';
import { InstitutionalPhotoCarousel } from './InstitutionalPhotoCarousel';

interface AboutEditorialSectionProps {
  onOpenPortal: () => void;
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
}) => {
  const [activeTab, setActiveTab] = useState<AboutTabId>('enfoque');
  const prefersReducedMotion = useReducedMotion();

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="sobre-nosotros" className="relative bg-[#FAFAF0]">
      {/* Vertical Gold Architectural Margin Accent Line */}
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

          <p className="mt-5 text-sm text-[#334155] leading-relaxed">
            {INSTITUTION_INFO.levels} en {INSTITUTION_INFO.address}.
          </p>
        </div>

        {/* Right Full-Bleed Panoramic Photo + L-Border + Explanatory Block */}
        <div className="lg:col-span-8">
          <div className="relative pl-4 sm:pl-8 lg:pl-0 pr-0">
            <div className="relative overflow-hidden border-l-[10px] border-b-[10px] border-[#266b31] bg-[#133818]">
              <img
                src={MEDIA_ASSETS.actoCentralReconocimiento.src}
                alt={MEDIA_ASSETS.actoCentralReconocimiento.alt}
                style={{ objectPosition: MEDIA_ASSETS.actoCentralReconocimiento.objectPosition ?? 'center 25%' }}
                className="w-full aspect-[16/10] max-h-[540px] object-cover transition-transform duration-700 ease-editorial hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Explanatory copy + Solid Fielding Gold CTA button */}
          <div className="px-6 sm:px-10 lg:px-16 pt-10 pb-12 lg:pt-14 lg:pb-16 max-w-2xl">
            <p className="text-[15px] sm:text-base text-[#334155] leading-[1.75]">
              En el <strong>Colegio Fielding Bolivia</strong> acompañamos el desarrollo integral desde{' '}
              <strong>Nivel Inicial (1ra y 2da Sección)</strong>, pasando por{' '}
              <strong>Nivel Primario</strong> hasta <strong>Nivel Secundario</strong>. Nuestro enfoque
              pedagógico integra metodologías STEAM, conciencia ambiental, enseñanza transversal del
              idioma inglés por niveles MCER y seguimiento familiar transparente con Fielding App.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleScrollToSection('niveles-educativos')}
                className="bg-[#d6a427] hover:bg-[#c0901b] active:scale-[0.985] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.16em] px-8 py-4 transition-all duration-200"
              >
                CONOCER NIVELES 2027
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

      {/* Part 1.25: 4 Complete Educational Levels — Inicial (1ra y 2da Sección), Primaria y Secundaria */}
      <div
        id="niveles-educativos"
        className="scroll-mt-24 max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-20 xl:pl-24 lg:pr-14 pb-16 lg:pb-20"
      >
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#266b31]">
              OFERTA EDUCATIVA COMPLETA • GESTIÓN 2027
            </p>
            <h3 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.015em] text-[#0f172a]">
              Cuatro Niveles de <span className="text-[#266b31]">Excelencia Formativa</span>
            </h3>
          </div>
          <p className="text-sm text-[#334155] max-w-xl leading-relaxed">
            Acompañamos cada etapa escolar con grupos cercanos, metodología activa STEAM e inglés
            progresivo en nuestra sede de <strong>{INSTITUTION_INFO.address}</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {ACADEMIC_LEVELS.map((lvl) => (
            <article
              key={lvl.id}
              className="group bg-white border border-[#C8CDD2]/80 hover:border-[#266b31] flex flex-col transition-all duration-300 shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#133818]">
                <img
                  src={lvl.media.src}
                  alt={lvl.media.alt}
                  style={{ objectPosition: lvl.media.objectPosition ?? 'center 25%' }}
                  className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#091c0d]/88 via-black/25 to-black/10"
                />
                <span className="absolute top-3.5 left-3.5 font-heading text-xs font-extrabold tracking-[0.14em] bg-[#1b4e23] text-[#d6a427] px-3 py-1 tabular-nums">
                  {lvl.order}
                </span>
                <span className="absolute bottom-3 left-3.5 right-3.5 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-white/95 drop-shadow-sm">
                  {lvl.stageLabel}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h4 className="font-heading text-lg font-bold text-[#0f172a] leading-snug">
                  {lvl.title}
                </h4>
                <p className="mt-1 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-[#266b31]">
                  {lvl.subtitle}
                </p>

                <p className="mt-3 text-xs sm:text-[13.5px] text-[#334155] leading-relaxed">
                  {lvl.description}
                </p>

                <ul className="mt-4 pt-4 border-t border-[#C8CDD2]/50 space-y-2 text-xs text-[#334155] flex-1">
                  {lvl.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#266b31] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleScrollToSection('formulario-gestion-2027')}
                  className="mt-5 inline-flex items-center justify-between w-full px-4 py-3 bg-[#FAFAF0] hover:bg-[#1b4e23] text-[#1b4e23] hover:text-white border border-[#C8CDD2]/80 hover:border-[#1b4e23] font-heading text-[11px] font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Consultar Gestión 2027</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Part 1.5: Rescued Institutional Dossier — Enfoque Educativo, Valores y Clubes */}
      <div
        id="enfoque-educativo"
        className="scroll-mt-24 max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-20 xl:pl-24 lg:pr-14 pb-16 lg:pb-20"
      >
        <div className="bg-white border border-[#C8CDD2]/75 p-6 sm:p-10 lg:p-12">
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
                      src={MEDIA_ASSETS.torneoMstronicProgramacion.src}
                      alt={MEDIA_ASSETS.torneoMstronicProgramacion.alt}
                      style={{
                        objectPosition:
                          MEDIA_ASSETS.torneoMstronicProgramacion.objectPosition ?? 'center 30%',
                      }}
                      className="w-full aspect-[16/10] object-cover"
                    />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#266b31]">
                      STEAM • Inicial (1ra/2da), Primaria y Secundaria
                    </span>
                    <a
                      href={WHATSAPP_CONTACT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#1b4e23] hover:text-[#266b31] editorial-underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Contáctanos por WhatsApp →</span>
                    </a>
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
                  para potenciar las habilidades tecnológicas, lingüísticas, ecológicas, artísticas
                  y deportivas de nuestros estudiantes.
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

      {/* Part 2: Interactive & Animated Real 2026 Photo Carousel (replaces old video block) */}
      <InstitutionalPhotoCarousel />
    </section>
  );
};
