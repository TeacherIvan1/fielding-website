import React, { useEffect, useState } from 'react';
import { Menu, Search, User, X } from 'lucide-react';
import { FieldingLogo } from './FieldingLogo';
import { INSTITUTION_INFO } from '../data/fieldingData';

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onOpenSearch: () => void;
  onOpenPortal: () => void;
  onOpenTour: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  menuOpen,
  onToggleMenu,
  onOpenSearch,
  onOpenPortal,
  onOpenTour,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled && !menuOpen ? 'shadow-[0_4px_24px_rgba(15,23,42,0.06)]' : ''
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 h-[72px] sm:h-[84px] flex items-center justify-between gap-3">
        {/* Left utility icons: Hamburger / Close, Portal Account, Search */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="fielding-mega-menu"
            aria-label={menuOpen ? 'Cerrar menú principal' : 'Abrir menú principal'}
            className="w-11 h-11 inline-flex items-center justify-center text-[#0f172a] hover:text-[#266b31] hover:bg-[#FAFAF0] transition-colors duration-200"
          >
            {menuOpen ? (
              <X className="w-[22px] h-[22px] stroke-[1.75]" />
            ) : (
              <Menu className="w-[22px] h-[22px] stroke-[1.75]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPortal}
            aria-label="Acceso a Fielding App (Portal Académico)"
            title="Fielding App — Portal Académico"
            className="w-11 h-11 inline-flex items-center justify-center text-[#0f172a] hover:text-[#266b31] hover:bg-[#FAFAF0] transition-colors duration-200"
          >
            <User className="w-[20px] h-[20px] stroke-[1.75]" />
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Buscar en el sitio del Colegio Fielding Bolivia"
            title="Buscar"
            className="w-11 h-11 inline-flex items-center justify-center text-[#0f172a] hover:text-[#266b31] hover:bg-[#FAFAF0] transition-colors duration-200"
          >
            <Search className="w-[20px] h-[20px] stroke-[1.75]" />
          </button>
        </div>

        {/* Center institutional SVG logo + anniversary mark */}
        <a
          href="#inicio"
          onClick={() => {
            if (menuOpen) onToggleMenu();
          }}
          className="inline-flex items-center gap-3 sm:gap-4 group focus-visible:outline-2"
          aria-label="Inicio — Colegio Fielding Bolivia"
        >
          <FieldingLogo variant="full" size="md" className="h-11 sm:h-[58px] transition-transform duration-300 group-hover:scale-[1.02]" />
          <span className="hidden md:block h-10 w-px bg-[#C8CDD2]" aria-hidden="true" />
          <div className="hidden md:flex flex-col leading-none text-left">
            <span className="font-heading text-xl font-extrabold text-[#1b4e23] tracking-tight tabular-nums">
              {INSTITUTION_INFO.anniversaryLabel}
            </span>
            <span className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#266b31] mt-1">
              Sucre • Bolivia
            </span>
          </div>
        </a>

        {/* Right Primary Solid Fielding Gold CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenTour}
            className="bg-[#d6a427] hover:bg-[#c0901b] active:scale-[0.985] text-[#112e16] font-heading text-[10px] sm:text-xs font-bold uppercase tracking-[0.11em] sm:tracking-[0.14em] whitespace-nowrap px-3.5 sm:px-7 h-10 sm:h-11 inline-flex items-center justify-center transition-all duration-200 shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
          >
            AGENDAR VISITA
          </button>
        </div>
      </div>

      {/* Subtle institutional accent bottom rule */}
      <div className="w-full h-[3px] bg-gradient-to-r from-[#1b4e23] via-[#266b31] to-[#d6a427]" />
    </header>
  );
};
