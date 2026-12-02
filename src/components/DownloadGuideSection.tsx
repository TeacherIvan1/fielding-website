import React, { useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { DOWNLOADABLE_GUIDE } from '../data/fieldingData';
import { FieldingLogo } from './FieldingLogo';

export const DownloadGuideSection: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadClick = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 4500);
  };

  return (
    <section id="guia-gratuita" className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14">
      <div className="max-w-[1260px] mx-auto bg-[#FAFAF0] border border-[#C8CDD2]/45 px-6 sm:px-12 lg:px-20 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Guide Copy & Key Bullet Points */}
          <div className="lg:col-span-6">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#0f172a]">
              {DOWNLOADABLE_GUIDE.eyebrow}
            </p>

            <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.14] tracking-[-0.02em] text-[#0f172a]">
              {DOWNLOADABLE_GUIDE.titleStart}{' '}
              <span className="text-[#266b31]">{DOWNLOADABLE_GUIDE.titleAccent}</span>{' '}
              {DOWNLOADABLE_GUIDE.titleEnd}
            </h2>

            <p className="mt-6 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
              {DOWNLOADABLE_GUIDE.lead}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm sm:text-[15px] text-[#334155]">
              {DOWNLOADABLE_GUIDE.bulletPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#266b31] shrink-0"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-[#266b31]">
              {DOWNLOADABLE_GUIDE.fileMeta}
            </p>
          </div>

          {/* Right Open 3D Booklet Visual + Wide Solid Fielding Gold CTA (matching frame_017) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* Tactile Open Booklet Spread */}
            <div className="relative w-full max-w-[420px] select-none">
              {/* Soft ground shadow beneath open book */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 inset-x-6 h-7 bg-[#0f172a]/20 blur-md rounded-full"
              />

              <div className="relative grid grid-cols-2 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.16)] border border-[#C8CDD2]/70 overflow-hidden aspect-[4/2.75]">
                {/* Left Open Page: Editorial White Cover Page */}
                <div className="relative bg-white p-5 sm:p-6 flex flex-col justify-between border-r border-[#C8CDD2]/50">
                  {/* Delicate geometric institutional hairlines */}
                  <div
                    aria-hidden="true"
                    className="absolute top-3 inset-x-3 h-[1.5px] bg-[#9ac29d]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-3 inset-y-3 w-[1.5px] bg-[#d6a427]"
                  />

                  <div className="relative z-10 pl-2 pt-2">
                    <FieldingLogo variant="emblem" size="sm" className="w-8 h-8 sm:w-10 sm:h-10" />
                  </div>

                  <div className="relative z-10 pl-2 my-auto py-2">
                    <p className="font-heading text-[11px] sm:text-[13px] font-extrabold leading-snug text-[#0f172a]">
                      {DOWNLOADABLE_GUIDE.bookletTitle}
                    </p>
                    <p className="mt-1 font-heading text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.16em] text-[#266b31]">
                      Gestión 2027 • Sucre
                    </p>
                  </div>

                  <p className="relative z-10 pl-2 font-script text-sm sm:text-base font-bold text-[#266b31]">
                    {DOWNLOADABLE_GUIDE.bookletMotto}
                  </p>

                  {/* Center book-spine inner shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/15 via-black/5 to-transparent"
                  />
                </div>

                {/* Right Open Page: Glossy Full-Bleed Fielding Student Photography */}
                <div className="relative bg-[#1b4e23] overflow-hidden">
                  <img
                    src={DOWNLOADABLE_GUIDE.coverMedia.src}
                    alt={DOWNLOADABLE_GUIDE.coverMedia.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Center book-spine inner shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/30 via-black/10 to-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Wide Solid Yellow/Gold Download Button */}
            <div className="mt-10 w-full max-w-[420px]">
              <a
                href={DOWNLOADABLE_GUIDE.fileUrl}
                download={DOWNLOADABLE_GUIDE.fileName}
                onClick={handleDownloadClick}
                className="w-full bg-[#d6a427] hover:bg-[#c0901b] active:scale-[0.99] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.16em] py-4 px-6 inline-flex items-center justify-center gap-2.5 transition-all duration-200 shadow-sm"
              >
                {downloaded ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>DESCARGANDO GUÍA PDF...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>{DOWNLOADABLE_GUIDE.ctaLabel}</span>
                  </>
                )}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
