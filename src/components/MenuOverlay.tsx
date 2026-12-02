import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { INSTITUTION_INFO, NAV_SECTIONS, QUICK_LINKS } from '../data/fieldingData';
import type { NavSubItem, QuickLinkItem } from '../types/portal';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onOpenTour: () => void;
  onOpenPortal: () => void;
  onOpenNewsArchive: () => void;
}

export const MenuOverlay: React.FC<MenuOverlayProps> = ({
  open,
  onClose,
  onOpenTour,
  onOpenPortal,
  onOpenNewsArchive,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(NAV_SECTIONS[0].id);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const activeSection =
    NAV_SECTIONS.find((section) => section.id === activeSectionId) ?? NAV_SECTIONS[0];

  const handleSubItemClick = (item: NavSubItem) => {
    onClose();
    if (item.action === 'tour') {
      onOpenTour();
      return;
    }
    if (item.action === 'portal') {
      onOpenPortal();
      return;
    }
    if (item.action === 'news-all') {
      onOpenNewsArchive();
      return;
    }
    const target = document.querySelector(item.href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleQuickLinkClick = (item: QuickLinkItem) => {
    onClose();
    if (item.action === 'tour') {
      onOpenTour();
      return;
    }
    if (item.action === 'portal') {
      onOpenPortal();
      return;
    }
    const target = document.querySelector(item.href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="fielding-mega-menu"
          aria-label="Menú principal del Colegio Fielding Bolivia"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 top-[75px] sm:top-[87px] bottom-0 z-40 bg-white flex flex-col overflow-y-auto"
        >
          {/* Main 3-column architectural navigation grid */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 max-w-[1440px] w-full mx-auto">
            {/* Column 1: Primary Sections */}
            <div className="lg:col-span-3 px-6 sm:px-10 lg:px-14 py-8 lg:py-14 border-b lg:border-b-0 lg:border-r border-[#C8CDD2]/55 flex flex-col justify-between">
              <div>
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#334155]/80 mb-6">
                  SECCIONES
                </p>

                <ul className="space-y-2">
                  {NAV_SECTIONS.map((section) => {
                    const isActive = section.id === activeSection.id;
                    return (
                      <li key={section.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveSectionId(section.id)}
                          onFocus={() => setActiveSectionId(section.id)}
                          onClick={() => setActiveSectionId(section.id)}
                          className={`group relative w-full text-left py-2.5 pl-4 font-heading text-lg sm:text-[21px] transition-colors duration-200 ${
                            isActive
                              ? 'text-[#0f172a] font-bold'
                              : 'text-[#334155] font-medium hover:text-[#266b31]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute left-0 top-1.5 bottom-1.5 w-[3px] transition-all duration-300 ease-editorial ${
                              isActive
                                ? 'bg-[#266b31] opacity-100 scale-y-100'
                                : 'bg-[#d6a427] opacity-0 scale-y-50 group-hover:opacity-60'
                            }`}
                          />
                          {section.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-10 pt-6 border-t border-[#C8CDD2]/45 space-y-2.5 text-sm text-[#334155]">
                <a
                  href="#contacto"
                  onClick={() => onClose()}
                  className="block py-1 hover:text-[#266b31] transition-colors"
                >
                  Contacto
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPortal();
                  }}
                  className="block py-1 text-left font-semibold text-[#1b4e23] hover:text-[#266b31] transition-colors"
                >
                  Portal Académico Fielding App
                </button>
              </div>
            </div>

            {/* Column 2: Dynamic Sub-links */}
            <div className="lg:col-span-5 px-6 sm:px-10 lg:px-14 py-8 lg:py-14 border-b lg:border-b-0 lg:border-r border-[#C8CDD2]/55 bg-white">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#266b31] mb-6">
                {activeSection.subHeading}
              </p>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={activeSection.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-3"
                >
                  {activeSection.items.map((subItem) => (
                    <li key={subItem.id}>
                      <button
                        type="button"
                        onClick={() => handleSubItemClick(subItem)}
                        className="group w-full text-left py-2 transition-colors"
                      >
                        <span className="block font-heading text-lg sm:text-[20px] font-medium text-[#334155] group-hover:text-[#1b4e23] group-hover:translate-x-1 transition-all duration-200">
                          {subItem.label}
                        </span>
                        <span className="block text-xs sm:text-[13px] text-[#334155]/75 mt-0.5">
                          {subItem.description}
                        </span>
                      </button>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>

            {/* Column 3: Quick Links (Snow White tinted rail) */}
            <div className="lg:col-span-4 px-6 sm:px-10 lg:px-14 py-8 lg:py-14 bg-[#FAFAF0]">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#334155]/80 mb-6">
                ENLACES RÁPIDOS
              </p>

              <ul className="space-y-3.5">
                {QUICK_LINKS.map((ql) => (
                  <li key={ql.id}>
                    <button
                      type="button"
                      onClick={() => handleQuickLinkClick(ql)}
                      className="group inline-flex items-center gap-2.5 text-left font-heading text-lg sm:text-[19px] font-medium text-[#1e293b] hover:text-[#266b31] transition-colors py-1"
                    >
                      <span>{ql.label}</span>
                      {ql.badge && (
                        <span className="font-heading text-[10px] font-bold uppercase tracking-wider bg-[#266b31] text-white px-2 py-0.5">
                          {ql.badge}
                        </span>
                      )}
                      <ArrowUpRight className="w-4 h-4 text-[#266b31] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-10 p-6 bg-white border border-[#C8CDD2]/70">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#266b31]">
                  ADMISIONES {INSTITUTION_INFO.academicYear}
                </p>
                <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                  Conoce nuestras aulas de Primaria y Secundaria, laboratorios de robótica y el
                  programa transversal de inglés MCER en Sucre.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTour();
                  }}
                  className="mt-4 w-full bg-[#d6a427] hover:bg-[#c0901b] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.14em] py-3 px-5 transition-colors"
                >
                  AGENDAR VISITA PRESENCIAL
                </button>
              </div>
            </div>
          </div>

          {/* Bottom contact & social utility strip */}
          <div className="border-t border-[#C8CDD2]/60 bg-white">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-[#0f172a]">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook de Colegio Fielding Bolivia"
                  className="w-9 h-9 inline-flex items-center justify-center hover:text-[#266b31] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram de Colegio Fielding Bolivia"
                  className="w-9 h-9 inline-flex items-center justify-center hover:text-[#266b31] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube de Colegio Fielding Bolivia"
                  className="w-9 h-9 inline-flex items-center justify-center hover:text-[#266b31] transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn de Colegio Fielding Bolivia"
                  className="w-9 h-9 inline-flex items-center justify-center hover:text-[#266b31] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#334155]">
                <span className="font-heading font-bold text-[#0f172a]">
                  {INSTITUTION_INFO.name}
                </span>
                <span>{INSTITUTION_INFO.address}</span>
                <span>{INSTITUTION_INFO.hours}</span>
                <a
                  href={`mailto:${INSTITUTION_INFO.email}`}
                  className="font-semibold text-[#266b31] hover:underline"
                >
                  {INSTITUTION_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
