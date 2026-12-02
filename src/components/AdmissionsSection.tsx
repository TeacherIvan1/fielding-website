import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INSTITUTION_INFO } from '../data/fieldingData';

interface AdmissionsSectionProps {
  onOpenTour: () => void;
}

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({ onOpenTour }) => {
  return (
    <section id="admisiones" className="relative bg-white py-20 lg:py-28">
      {/* Vertical Institutional Green Margin Accent Line (matching reference frame_010) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-8 xl:left-14 top-10 bottom-10 w-[3px] bg-[#266b31]"
      />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-20 xl:pl-24 lg:pr-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Heading */}
          <div className="lg:col-span-5">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#0f172a]">
              SER PARTE DE FIELDING
            </p>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0f172a]">
              Proceso de <span className="text-[#266b31]">Admisión</span>
            </h2>
          </div>

          {/* Right Invitation + Bottom-Right Action Arrow */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <p className="text-[15px] sm:text-base text-[#334155] leading-[1.75] max-w-xl">
              Invitamos a todas las familias de Sucre a recorrer nuestras instalaciones, conocer a
              nuestro plantel docente y descubrir las oportunidades académicas, bilingües y
              científicas que el <strong>{INSTITUTION_INFO.name}</strong> ofrece para Primaria y
              Secundaria en la {INSTITUTION_INFO.academicYear}.
            </p>

            {/* Quick steps strip */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#C8CDD2]/60 pt-6 max-w-2xl">
              <div>
                <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#266b31]">
                  Etapa 1
                </span>
                <p className="mt-1 text-xs font-semibold text-[#0f172a]">Visita al Campus</p>
                <p className="mt-0.5 text-xs text-[#334155]">Recorrido guiado y charla con Dirección.</p>
              </div>
              <div>
                <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#266b31]">
                  Etapa 2
                </span>
                <p className="mt-1 text-xs font-semibold text-[#0f172a]">Diagnóstico MCER</p>
                <p className="mt-0.5 text-xs text-[#334155]">Ubicación de nivel de inglés y entrevista.</p>
              </div>
              <div>
                <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#266b31]">
                  Etapa 3
                </span>
                <p className="mt-1 text-xs font-semibold text-[#0f172a]">Filiación y Fielding App</p>
                <p className="mt-0.5 text-xs text-[#334155]">Registro RUDE y activación familiar.</p>
              </div>
            </div>

            {/* Bottom-right "CONOCER MÁS →" circular button matching frame_010 */}
            <div className="mt-10 flex justify-start lg:justify-end">
              <button
                type="button"
                onClick={onOpenTour}
                className="group inline-flex items-center gap-4 py-2 text-[#0f172a] hover:text-[#266b31] transition-colors"
              >
                <span className="font-heading text-xs font-bold uppercase tracking-[0.18em]">
                  CONOCER MÁS
                </span>
                <span className="w-11 h-11 rounded-full border border-[#C8CDD2] group-hover:border-[#266b31] group-hover:bg-[#266b31] group-hover:text-white inline-flex items-center justify-center transition-all duration-300 ease-editorial">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
