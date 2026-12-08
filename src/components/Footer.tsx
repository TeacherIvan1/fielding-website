import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  FIELDING_APP_URL,
  INSTITUTION_INFO,
  OFFICIAL_EDUCATION_LINKS,
  OFFICIAL_SOCIAL_LINKS,
  WHATSAPP_CONTACT_URL,
} from '../data/fieldingData';
import { FieldingLogo } from './FieldingLogo';
import { SocialIcon } from './SocialIcons';

interface FooterProps {
  onOpenPortal: () => void;
  onOpenNewsArchive: () => void;
}

export const Footer: React.FC<FooterProps> = ({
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
      {/* Top solid institutional green accent band */}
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
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowSubscribeForm(true)}
                  className="bg-[#1b4e23] hover:bg-[#266b31] active:scale-[0.985] text-white font-heading text-xs font-bold uppercase tracking-[0.16em] px-8 py-4 transition-all duration-200"
                >
                  SUSCRIBIRSE AL BOLETÍN
                </button>
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#d6a427] hover:bg-[#c0901b] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.16em] px-7 py-4 inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>CONTÁCTANOS</span>
                </a>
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
                    name="newsletterEmail"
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
          {/* Top Multi-Column Institutional Navigation & Official Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/15">
            {/* Column 1: Mission & Heritage in Sucre */}
            <div className="sm:col-span-2 lg:col-span-3 lg:pr-6">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6a427]">
                NUESTRA IDENTIDAD EN BOLIVIA
              </h3>
              <p className="mt-4 text-xs sm:text-[13px] text-[#e8f3e9]/90 leading-[1.75]">
                Desde {INSTITUTION_INFO.address}, formamos estudiantes íntegros desde Nivel Inicial
                (1ra y 2da Sección) hasta Secundaria con conciencia ambiental, inglés MCER y
                excelencia STEAM.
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
                    Sobre Nosotros
                  </a>
                </li>
                <li>
                  <a href="#niveles-educativos" className="hover:text-[#d6a427] transition-colors">
                    Niveles Educativos (4 Etapas)
                  </a>
                </li>
                <li>
                  <a href="#enfoque-educativo" className="hover:text-[#d6a427] transition-colors">
                    Enfoque STEAM y Clubes
                  </a>
                </li>
                <li>
                  <a href="#vida-institucional" className="hover:text-[#d6a427] transition-colors">
                    Vida Institucional 2026
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Admisiones 2027 */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6a427]">
                ADMISIONES 2027
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-[#e8f3e9]/90">
                <li>
                  <a
                    href="#formulario-gestion-2027"
                    className="hover:text-[#d6a427] transition-colors"
                  >
                    Formulario Gestión 2027
                  </a>
                </li>
                <li>
                  <a href="#requisitos-2027" className="hover:text-[#d6a427] transition-colors">
                    Requisitos 2027
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#d6a427] transition-colors"
                  >
                    Contáctanos por WhatsApp
                  </a>
                </li>
                <li>
                  <a href="#guia-gratuita" className="hover:text-[#d6a427] transition-colors">
                    Guía Gratuita PDF
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Noticias y Portal */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6a427]">
                COMUNIDAD
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-[#e8f3e9]/90">
                <li>
                  <button
                    type="button"
                    onClick={onOpenPortal}
                    className="font-semibold text-[#9ac29d] hover:text-[#d6a427] transition-colors text-left"
                  >
                    Fielding App (Portal)
                  </button>
                </li>
                <li>
                  <a href="#noticias-eventos" className="hover:text-[#d6a427] transition-colors">
                    Eventos Gestión 2026
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenNewsArchive}
                    className="hover:text-[#d6a427] transition-colors text-left"
                  >
                    Archivo Fotográfico 2026
                  </button>
                </li>
                <li>
                  <a href="#boletin" className="hover:text-[#d6a427] transition-colors">
                    Boletín Institucional
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5: Enlaces Oficiales & Mapa */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6a427]">
                ENLACES Y UBICACIÓN
              </h3>
              <ul className="mt-4 space-y-3 text-xs sm:text-[13px] text-[#e8f3e9]/90">
                {OFFICIAL_EDUCATION_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2 hover:text-[#d6a427] transition-colors group"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#9ac29d] group-hover:text-[#d6a427]" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={FIELDING_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 text-[#9ac29d] hover:text-[#d6a427] font-semibold transition-colors group"
                  >
                    <span>Plataforma Académica Fielding App</span>
                    <ExternalLink className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  </a>
                </li>
                <li>
                  <a
                    href={INSTITUTION_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 text-[#d6a427] hover:underline font-semibold transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>Ver mapa: {INSTITUTION_INFO.address}</span>
                    <ExternalLink className="w-3 h-3 mt-1 shrink-0" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive Location Map Strip + Official Contact Details */}
          <div className="pt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Official Sucre Contact Info */}
            <div className="md:col-span-4 space-y-2 text-xs text-[#e8f3e9]/90">
              <p className="font-heading text-sm font-bold text-white mb-2">
                {INSTITUTION_INFO.name}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#d6a427] shrink-0" />
                <a
                  href={INSTITUTION_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-[#d6a427] transition-colors"
                >
                  {INSTITUTION_INFO.address}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#d6a427] shrink-0" />
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d6a427] transition-colors font-semibold tabular-nums"
                >
                  WhatsApp: {INSTITUTION_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#d6a427] shrink-0" />
                <a
                  href={INSTITUTION_INFO.phoneHref}
                  className="hover:text-[#d6a427] transition-colors tabular-nums"
                >
                  Tel. {INSTITUTION_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#d6a427] shrink-0" />
                <a
                  href={`mailto:${INSTITUTION_INFO.email}`}
                  className="text-[#9ac29d] hover:text-[#d6a427] transition-colors"
                >
                  {INSTITUTION_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#d6a427] shrink-0" />
                <span>{INSTITUTION_INFO.hours}</span>
              </p>
            </div>

            {/* Map Location Card (Calle Arenales #210, Sucre) */}
            <div className="md:col-span-4">
              <div className="bg-[#133818] border border-white/15 p-3">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#d6a427]">
                    Mapa · {INSTITUTION_INFO.street}
                  </span>
                  <a
                    href={INSTITUTION_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading text-[10px] font-bold uppercase tracking-wider text-[#9ac29d] hover:text-white inline-flex items-center gap-1"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <iframe
                  title="Ubicación Colegio Fielding Bolivia — Calle Arenales #210, Sucre"
                  src="https://maps.google.com/maps?q=Calle%20Arenales%20210%2C%20Sucre%2C%20Bolivia&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-32 border-0 bg-[#0e2612]"
                />
              </div>
            </div>

            {/* Official Social Media Icons & Copyright */}
            <div className="md:col-span-4 flex flex-col md:items-end gap-4">
              <div className="flex items-center gap-3">
                {OFFICIAL_SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    title={`${social.label} • ${social.handle}`}
                    className="w-10 h-10 rounded-full border border-white/25 hover:border-[#d6a427] hover:bg-[#d6a427] hover:text-[#112e16] inline-flex items-center justify-center transition-all duration-200"
                  >
                    <SocialIcon platform={social.id} className="w-4 h-4" />
                  </a>
                ))}
              </div>

              <div className="md:text-right space-y-1 text-xs text-[#e8f3e9]/80">
                <p>
                  © {INSTITUTION_INFO.copyrightYear} {INSTITUTION_INFO.name}
                </p>
                <p>Todos los derechos reservados • {INSTITUTION_INFO.address}</p>
                <p>
                  <a
                    href={FIELDING_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#d6a427] hover:underline font-semibold"
                  >
                    Portal Académico Fielding App ↗
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
