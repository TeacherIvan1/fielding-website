import React, { useState } from 'react';
import { CheckCircle2, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { FIELDING_APP_URL, INSTITUTION_INFO } from '../data/fieldingData';
import { FieldingLogo } from './FieldingLogo';

interface FooterProps {
  onOpenTour: () => void;
  onOpenPortal: () => void;
  onOpenNewsArchive: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenTour,
  onOpenPortal,
  onOpenNewsArchive,
}) => {
  const [showSubscribeForm, setShowSubscribeForm] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Ingresa un correo electrónico válido (ej. familia@correo.com).');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contacto" className="w-full">
      {/* Top solid institutional green accent band (matching frame_018) */}
      <div className="w-full h-[5px] bg-[#266b31]" />

      {/* Part 1: White Newsletter / Boletín Strip */}
      <div id="boletin" className="bg-white border-b border-[#C8CDD2]/45">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12">
          {/* Left Emblem Column */}
          <div className="md:col-span-4 lg:col-span-3 px-6 sm:px-10 py-12 md:py-16 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#C8CDD2]/50">
            <FieldingLogo variant="full" size="xl" className="h-24 sm:h-28" />
          </div>

          {/* Right Boletín Invitation & Subscription Control */}
          <div className="md:col-span-8 lg:col-span-9 px-6 sm:px-12 lg:px-16 py-12 md:py-16 flex flex-col justify-center">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#334155]">
              BOLETÍN INSTITUCIONAL
            </p>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-[34px] font-semibold leading-tight text-[#266b31] max-w-2xl">
              Mantente al día con todo lo que sucede en el Colegio
            </h2>

            {!showSubscribeForm && !subscribed && (
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => setShowSubscribeForm(true)}
                  className="bg-[#1b4e23] hover:bg-[#266b31] active:scale-[0.985] text-white font-heading text-xs font-bold uppercase tracking-[0.16em] px-8 py-4 transition-all duration-200"
                >
                  SUSCRIBIRSE AL BOLETÍN
                </button>
              </div>
            )}

            {showSubscribeForm && !subscribed && (
              <form onSubmit={handleSubscribe} className="mt-6 max-w-xl" noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Correo electrónico para suscribirse al boletín
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="tu.correo@ejemplo.com"
                    className="flex-1 h-12 px-4 bg-[#FAFAF0] border border-[#C8CDD2] text-sm text-[#0f172a] placeholder:text-[#334155]/60 focus:border-[#266b31] focus:bg-white transition-colors"
                    required
                  />
                  <button
                    type="submit"
                    className="h-12 bg-[#1b4e23] hover:bg-[#266b31] text-white font-heading text-xs font-bold uppercase tracking-[0.16em] px-7 transition-colors shrink-0"
                  >
                    CONFIRMAR SUSCRIPCIÓN
                  </button>
                </div>
                {emailError && (
                  <p role="alert" className="mt-2 text-xs font-semibold text-red-700">
                    {emailError}
                  </p>
                )}
              </form>
            )}

            {subscribed && (
              <div
                role="status"
                className="mt-6 inline-flex items-center gap-3 bg-[#FAFAF0] border border-[#9ac29d] px-5 py-3.5 text-sm text-[#1b4e23] max-w-xl"
              >
                <CheckCircle2 className="w-5 h-5 text-[#266b31] shrink-0" />
                <span>
                  <strong>¡Suscripción confirmada!</strong> Recibirás los comunicados, eventos y
                  fechas clave del {INSTITUTION_INFO.name}.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Part 2: Deep Institutional Green Main Footer Block */}
      <div className="bg-[#1b4e23] text-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 pb-12">
          {/* Top 6-column Navigation & Institutional Mission Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/15">
            {/* Column 1: Mission & Heritage in Sucre */}
            <div className="sm:col-span-2 lg:col-span-3 lg:pr-6">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6a427]">
                NUESTRA IDENTIDAD EN BOLIVIA
              </h3>
              <p className="mt-4 text-xs sm:text-[13px] text-[#e8f3e9]/90 leading-[1.75]">
                Desde Sucre, Chuquisaca, formamos estudiantes íntegros que honran la riqueza
                cultural boliviana mientras desarrollan competencias científicas, bilingües y
                tecnológicas para liderar el futuro.
              </p>
            </div>

            {/* Column 2: Nosotros */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6a427]">
                NOSOTROS
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-[#e8f3e9]/90">
                <li>
                  <a href="#sobre-nosotros" className="hover:text-[#d6a427] transition-colors">
                    Mensaje de Dirección
                  </a>
                </li>
                <li>
                  <a href="#sobre-nosotros" className="hover:text-[#d6a427] transition-colors">
                    Por qué elegir Fielding
                  </a>
                </li>
                <li>
                  <a href="#video-institucional" className="hover:text-[#d6a427] transition-colors">
                    Video Institucional
                  </a>
                </li>
                <li>
                  <a href="#guia-gratuita" className="hover:text-[#d6a427] transition-colors">
                    Valores y Comunidad
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Propuesta Académica */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6a427]">
                ACADÉMICO
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-[#e8f3e9]/90">
                <li>
                  <a href="#sobre-nosotros" className="hover:text-[#d6a427] transition-colors">
                    Primaria (1° a 6°)
                  </a>
                </li>
                <li>
                  <a href="#sobre-nosotros" className="hover:text-[#d6a427] transition-colors">
                    Secundaria (1° a 6°)
                  </a>
                </li>
                <li>
                  <a href="#noticias-eventos" className="hover:text-[#d6a427] transition-colors">
                    Inglés MCER A1 – C1
                  </a>
                </li>
                <li>
                  <a href="#noticias-eventos" className="hover:text-[#d6a427] transition-colors">
                    Robótica y Olimpiadas
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Admisiones */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6a427]">
                ADMISIONES
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-[#e8f3e9]/90">
                <li>
                  <a href="#admisiones" className="hover:text-[#d6a427] transition-colors">
                    Proceso de Postulación
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTour}
                    className="hover:text-[#d6a427] transition-colors text-left"
                  >
                    Visitas y Puertas Abiertas
                  </button>
                </li>
                <li>
                  <a href="#guia-gratuita" className="hover:text-[#d6a427] transition-colors">
                    Guía Gratuita PDF
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5: Noticias & Enlaces Rápidos */}
            <div className="lg:col-span-3 grid grid-cols-2 gap-6">
              <div>
                <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6a427]">
                  NOTICIAS
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-[#e8f3e9]/90">
                  <li>
                    <a href="#noticias-eventos" className="hover:text-[#d6a427] transition-colors">
                      Últimas Noticias
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenNewsArchive}
                      className="hover:text-[#d6a427] transition-colors text-left"
                    >
                      Eventos Escolares
                    </button>
                  </li>
                  <li>
                    <a href="#boletin" className="hover:text-[#d6a427] transition-colors">
                      Boletín Fielding
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6a427]">
                  ENLACES RÁPIDOS
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-[#e8f3e9]/90">
                  <li>
                    <button
                      type="button"
                      onClick={onOpenPortal}
                      className="font-semibold text-[#9ac29d] hover:text-[#d6a427] transition-colors text-left"
                    >
                      Fielding App
                    </button>
                  </li>
                  <li>
                    <a href="#admisiones" className="hover:text-[#d6a427] transition-colors">
                      Gestión 2027
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenTour}
                      className="hover:text-[#d6a427] transition-colors text-left"
                    >
                      Contacto Directo
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Contact, Social Icons & Legal Row */}
          <div className="pt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            {/* Contact info */}
            <div className="md:col-span-4 space-y-1 text-xs text-[#e8f3e9]/90">
              <p className="font-heading text-sm font-bold text-white">{INSTITUTION_INFO.name}</p>
              <p>{INSTITUTION_INFO.address}</p>
              <p>{INSTITUTION_INFO.hours}</p>
              <p>
                <a
                  href={`mailto:${INSTITUTION_INFO.email}`}
                  className="text-[#9ac29d] hover:text-[#d6a427] transition-colors"
                >
                  {INSTITUTION_INFO.email}
                </a>
              </p>
            </div>

            {/* Social Media */}
            <div className="md:col-span-4 flex items-center md:justify-center gap-3">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn de Colegio Fielding Bolivia"
                className="w-10 h-10 rounded-full border border-white/20 hover:border-[#d6a427] hover:text-[#d6a427] inline-flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube de Colegio Fielding Bolivia"
                className="w-10 h-10 rounded-full border border-white/20 hover:border-[#d6a427] hover:text-[#d6a427] inline-flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook de Colegio Fielding Bolivia"
                className="w-10 h-10 rounded-full border border-white/20 hover:border-[#d6a427] hover:text-[#d6a427] inline-flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram de Colegio Fielding Bolivia"
                className="w-10 h-10 rounded-full border border-white/20 hover:border-[#d6a427] hover:text-[#d6a427] inline-flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>

            {/* Copyright & Fielding App Direct Link */}
            <div className="md:col-span-4 md:text-right space-y-1 text-xs text-[#e8f3e9]/80">
              <p>
                © {INSTITUTION_INFO.copyrightYear} {INSTITUTION_INFO.name}
              </p>
              <p>Todos los derechos reservados • Sucre, Bolivia</p>
              <p>
                <a
                  href={FIELDING_APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#d6a427] hover:underline font-semibold"
                >
                  Portal Académico Fielding App ↗
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
