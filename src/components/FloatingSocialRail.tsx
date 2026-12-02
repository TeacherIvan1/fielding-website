import React from 'react';
import { OFFICIAL_SOCIAL_LINKS } from '../data/fieldingData';
import { SocialIcon } from './SocialIcons';

export const FloatingSocialRail: React.FC = () => {
  return (
    <aside
      aria-label="Redes sociales oficiales del Colegio Fielding Bolivia"
      className="fixed right-2.5 bottom-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-3.5 z-30 print:hidden"
    >
      <div className="flex flex-row md:flex-col items-center gap-1 bg-[#1b4e23]/95 backdrop-blur-sm border border-[#9ac29d]/35 p-1.5 shadow-[0_10px_28px_rgba(19,56,24,0.28)]">
        {OFFICIAL_SOCIAL_LINKS.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.ariaLabel}
            title={`${social.label} • ${social.handle}`}
            className="group relative w-9 h-9 md:w-10 md:h-10 inline-flex items-center justify-center text-[#FAFAF0] hover:bg-[#d6a427] hover:text-[#112e16] transition-all duration-200"
          >
            <SocialIcon platform={social.id} className="w-[17px] h-[17px]" />
            <span
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute right-full mr-2.5 whitespace-nowrap bg-[#133818] text-white font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1.5 border border-[#d6a427]/50 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md"
            >
              {social.label}
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
};
