import React, { useEffect, useState } from 'react';
import { Clock, MapPin, Menu, MessageCircle, Search, User, X } from 'lucide-react';
import { FieldingLogo } from './FieldingLogo';
import { INSTITUTION_INFO, WHATSAPP_CONTACT_URL } from '../data/fieldingData';

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onOpenSearch: () => void;
  onOpenPortal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  menuOpen,
  onToggleMenu,
  onOpenSearch,
  onOpenPortal,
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
      {/* Top Institutional Utility Bar with Official Address & WhatsApp */}
      <div className="bg-[#1b4e23] text-[#FAFAF0] text-[10px] sm:text-[11px] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 h-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 truncate">
            <a
              href={INSTITUTION_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#d6a427] transition-colors truncate"
            >
              <MapPin className="w-3 h-3 text-[#d6a427] shrink-0" />
              <span className="font-medium sm:hidden">{INSTITUTION_INFO.street}</span>
              <span className="font-medium hidden sm:inline">{INSTITUTION_INFO.address}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#e8f3e9]/85">
              <Clock className="w-3 h-3 text-[#9ac29d] shrink-0" />
              <span>{INSTITUTION_INFO.hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={WHATSAPP_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-heading font-bold tracking-wider text-[#d6a427] hover:text-white transition-colors tabular-nums"
            >
              <MessageCircle className="w-3 h-3 shrink-0" />
              <span>WhatsApp {INSTITUTION_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header Navigation Bar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 h-[68px] sm:h-[78px] flex items-center justify-between gap-3">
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
          <FieldingLogo
            variant="full"
            size="md"
            className="h-11 sm:h-[54px] transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="hidden md:block h-9 w-px bg-[#C8CDD2]" aria-hidden="true" />
          <div className="hidden md:flex flex-col leading-none text-left">
            <span className="font-heading text-xl font-extrabold text-[#1b4e23] tracking-tight tabular-nums">
              {INSTITUTION_INFO.anniversaryLabel}
            </span>
            <span className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#266b31] mt-1">
              Sucre • Bolivia
            </span>
          </div>
        </a>

        {/* Right Primary Solid Fielding Gold CTA → WhatsApp Administrativo */}
        <div className="flex items-center shrink-0">
          <a
            href={WHATSAPP_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contáctanos por WhatsApp oficial del Colegio Fielding Bolivia (+591 72893007)"
            className="bg-[#d6a427] hover:bg-[#c0901b] active:scale-[0.985] text-[#112e16] font-heading text-[10px] sm:text-xs font-bold uppercase tracking-[0.11em] sm:tracking-[0.14em] whitespace-nowrap px-3.5 sm:px-7 h-10 sm:h-11 inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
            <span>CONTÁCTANOS</span>
          </a>
        </div>
      </div>

      {/* Subtle institutional accent bottom rule */}
      <div className="w-full h-[3px] bg-gradient-to-r from-[#1b4e23] via-[#266b31] to-[#d6a427]" />
    </header>
  );
};
