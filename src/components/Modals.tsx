import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  FIELDING_APP_ROLES,
  FIELDING_APP_URL,
  INSTITUTION_INFO,
  NEWS_EVENTS,
} from '../data/fieldingData';
import type { NewsEventItem, NewsEventKind, SearchableEntry } from '../types/portal';
import { FieldingLogo } from './FieldingLogo';

function useEscapeClose(open: boolean, onClose: () => void) {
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
}

/* ============================================================================
 * 1. SEARCH MODAL
 * ========================================================================== */
interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onOpenTour: () => void;
  onOpenPortal: () => void;
  onSelectArticle: (item: NewsEventItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onOpenTour,
  onOpenPortal,
  onSelectArticle,
}) => {
  const [query, setQuery] = useState('');
  const prefersReducedMotion = useReducedMotion();
  useEscapeClose(open, onClose);

  const catalog: SearchableEntry[] = useMemo(
    () => [
      {
        id: 'sec-about',
        title: 'Sobre Nosotros — Enfoque STEAM, Valores y Clubes',
        category: 'Institucional',
        snippet:
          'Aprendizaje Basado en Proyectos, conciencia ambiental, Club de Computación, Club de Inglés y Robótica.',
        targetId: '#enfoque-educativo',
        action: 'scroll',
      },
      {
        id: 'sec-preinscripcion',
        title: 'Formulario de Preinscripción y Requisitos de Admisión 2027',
        category: 'Admisiones 2027',
        snippet:
          'Preinscripción en línea y requisitos para Alumno Nuevo (4 pasos), Alumno Traslado y Alumno Regular.',
        targetId: '#requisitos-2027',
        action: 'scroll',
      },
      {
        id: 'sec-video',
        title: 'Video Institucional — 6 Años del Colegio Fielding Bolivia',
        category: 'Multimedia',
        snippet: 'Recorrido audiovisual por nuestra comunidad educativa y espacios en Sucre.',
        targetId: '#video-institucional',
        action: 'scroll',
      },
      {
        id: 'sec-admissions-tour',
        title: 'Agendar Visita al Campus — Arenales #330, Sucre',
        category: 'Visitas',
        snippet: 'Recorre nuestras instalaciones • Tel. 72893007 • colegiofielding@gmail.com.',
        action: 'tour',
      },
      {
        id: 'sec-portal',
        title: 'Fielding App — Portal Académico en Tiempo Real',
        category: 'Plataforma',
        snippet: 'Acceso para Padres, Estudiantes, Docentes, Administrativos y Dirección General.',
        action: 'portal',
      },
      {
        id: 'sec-guide',
        title: 'Guía Gratuita PDF: Cómo elegir el colegio ideal para tus hijos',
        category: 'Descarga Gratuita',
        snippet: 'Guía práctica para familias de Sucre rumbo a la Gestión 2027.',
        targetId: '#guia-gratuita',
        action: 'scroll',
      },
      ...NEWS_EVENTS.map<SearchableEntry>((n) => ({
        id: `news-${n.id}`,
        title: n.title,
        category: n.kind === 'NOTICIA' ? 'Noticia' : 'Evento',
        snippet: n.excerpt,
        action: 'article',
        articleId: n.id,
      })),
    ],
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.slice(0, 6);
    return catalog.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.snippet.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
    );
  }, [catalog, query]);

  const handleSelect = (entry: SearchableEntry) => {
    onClose();
    if (entry.action === 'tour') {
      onOpenTour();
      return;
    }
    if (entry.action === 'portal') {
      onOpenPortal();
      return;
    }
    if (entry.action === 'article' && entry.articleId) {
      const found = NEWS_EVENTS.find((n) => n.id === entry.articleId);
      if (found) onSelectArticle(found);
      return;
    }
    if (entry.targetId) {
      document
        .querySelector(entry.targetId)
        ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Buscador del Colegio Fielding Bolivia"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[70] bg-[#0f172a]/65 backdrop-blur-sm flex items-start justify-center p-4 sm:pt-20"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white shadow-2xl border border-[#C8CDD2] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#C8CDD2]/70 bg-[#FAFAF0]">
              <Search className="w-5 h-5 text-[#266b31] shrink-0" />
              <label htmlFor="site-search-input" className="sr-only">
                Buscar contenido en el sitio del Colegio Fielding Bolivia
              </label>
              <input
                id="site-search-input"
                name="q"
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar admisiones, robótica, inglés MCER, Fielding App, noticias..."
                className="flex-1 bg-transparent text-sm sm:text-base text-[#0f172a] placeholder:text-[#334155]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar buscador"
                className="w-9 h-9 inline-flex items-center justify-center text-[#334155] hover:text-[#0f172a] hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto divide-y divide-[#C8CDD2]/45">
              {results.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#334155]">
                  No encontramos resultados para <strong>“{query}”</strong>. Prueba con{' '}
                  <em>admisiones</em>, <em>robótica</em>, <em>inglés</em> o <em>Fielding App</em>.
                </div>
              ) : (
                results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="w-full text-left px-6 py-4 hover:bg-[#FAFAF0] transition-colors flex items-start justify-between gap-4 group"
                  >
                    <div>
                      <span className="inline-block font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#266b31] mb-1">
                        {item.category}
                      </span>
                      <p className="font-heading text-sm font-bold text-[#0f172a] group-hover:text-[#1b4e23]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-[#334155]">{item.snippet}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#266b31] mt-2 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
 * 2. TOUR & ADMISSIONS MODAL
 * ========================================================================== */
interface TourAdmissionsModalProps {
  open: boolean;
  onClose: () => void;
}

export const TourAdmissionsModal: React.FC<TourAdmissionsModalProps> = ({ open, onClose }) => {
  const [familyName, setFamilyName] = useState('');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState('Primaria (1° a 6°)');
  const [visitDate, setVisitDate] = useState('Mañana • 09:30');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEscapeClose(open, onClose);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!familyName.trim() || !email.trim()) {
      setError('Por favor completa el nombre de contacto y tu correo electrónico.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Agendar visita al Colegio Fielding Bolivia"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-[#0f172a]/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={resetAndClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white shadow-2xl border border-[#C8CDD2] overflow-hidden max-h-[92vh] overflow-y-auto"
          >
            {/* Header Bar */}
            <div className="bg-[#1b4e23] text-white px-6 sm:px-8 py-6 flex items-center justify-between gap-4 border-b-4 border-[#d6a427]">
              <div>
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#d6a427]">
                  ADMISIONES {INSTITUTION_INFO.academicYear}
                </p>
                <h2 className="mt-1 font-heading text-xl sm:text-2xl font-bold">
                  Agendar Visita al Campus
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Cerrar formulario de visita"
                className="w-10 h-10 inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#9ac29d]/30 text-[#1b4e23] inline-flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-[#266b31]" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#1b4e23]">
                    ¡Solicitud Registrada con Éxito!
                  </h3>
                  <p className="text-sm text-[#334155] leading-relaxed max-w-md mx-auto">
                    Gracias, <strong>{familyName}</strong>. Secretaría de Admisiones se comunicará
                    contigo a <strong>{email}</strong> para confirmar tu recorrido presencial en{' '}
                    {INSTITUTION_INFO.city} ({level} — horario {visitDate}).
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-4 bg-[#1b4e23] hover:bg-[#266b31] text-white font-heading text-xs font-bold uppercase tracking-[0.16em] px-8 py-3.5 transition-colors"
                  >
                    VOLVER AL PORTAL
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    Recorre nuestras instalaciones en <strong>{INSTITUTION_INFO.address}</strong>{' '}
                    ({INSTITUTION_INFO.hours} • Tel. {INSTITUTION_INFO.phone}), conversa con
                    Dirección General y conoce nuestro modelo académico STEAM y Fielding App.
                  </p>

                  {error && (
                    <div
                      role="alert"
                      className="p-3 bg-red-50 border border-red-200 text-xs font-semibold text-red-700"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="tour-family"
                        className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                      >
                        Padre / Madre o Tutor *
                      </label>
                      <input
                        id="tour-family"
                        type="text"
                        value={familyName}
                        onChange={(e) => setFamilyName(e.target.value)}
                        placeholder="Ej. Familia Rojas Méndez"
                        className="w-full h-11 px-3.5 bg-[#FAFAF0] border border-[#C8CDD2] text-sm text-[#0f172a] focus:border-[#266b31] focus:bg-white transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="tour-email"
                        className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                      >
                        Correo Electrónico *
                      </label>
                      <input
                        id="tour-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="familia@correo.com"
                        className="w-full h-11 px-3.5 bg-[#FAFAF0] border border-[#C8CDD2] text-sm text-[#0f172a] focus:border-[#266b31] focus:bg-white transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="tour-level"
                        className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                      >
                        Nivel de Interés
                      </label>
                      <select
                        id="tour-level"
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className="w-full h-11 px-3.5 bg-[#FAFAF0] border border-[#C8CDD2] text-sm text-[#0f172a] focus:border-[#266b31] focus:bg-white transition-colors"
                      >
                        <option>Primaria (1° a 6°)</option>
                        <option>Secundaria (1° a 6°)</option>
                        <option>Primaria y Secundaria (Hermanos)</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="tour-slot"
                        className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                      >
                        Horario Preferido
                      </label>
                      <select
                        id="tour-slot"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full h-11 px-3.5 bg-[#FAFAF0] border border-[#C8CDD2] text-sm text-[#0f172a] focus:border-[#266b31] focus:bg-white transition-colors"
                      >
                        <option>Mañana • 09:30</option>
                        <option>Media Mañana • 11:00</option>
                        <option>Tarde • 15:00</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="tour-notes"
                      className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                    >
                      Consulta Adicional (Opcional)
                    </label>
                    <textarea
                      id="tour-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Curso al que postula el estudiante, consultas sobre inglés MCER o becas..."
                      className="w-full p-3.5 bg-[#FAFAF0] border border-[#C8CDD2] text-sm text-[#0f172a] focus:border-[#266b31] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 bg-[#d6a427] hover:bg-[#c0901b] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.16em] py-4 px-6 transition-colors"
                    >
                      SOLICITAR VISITA AL CAMPUS
                    </button>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="bg-[#FAFAF0] hover:bg-slate-100 text-[#334155] border border-[#C8CDD2] font-heading text-xs font-bold uppercase tracking-[0.14em] py-4 px-6 transition-colors"
                    >
                      CANCELAR
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
 * 3. FIELDING APP PORTAL GATEWAY MODAL
 * ========================================================================== */
interface FieldingAppPortalModalProps {
  open: boolean;
  onClose: () => void;
}

const ROLE_ICON_MAP = {
  parent: Users,
  student: GraduationCap,
  teacher: BookOpen,
  staff: Building2,
  admin: ShieldCheck,
};

export const FieldingAppPortalModal: React.FC<FieldingAppPortalModalProps> = ({
  open,
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();
  useEscapeClose(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Acceso al Portal Académico Fielding App"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-[#0f172a]/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white shadow-2xl border border-[#C8CDD2] overflow-hidden max-h-[92vh] overflow-y-auto"
          >
            <div className="bg-[#1b4e23] text-white px-6 sm:px-8 py-6 flex items-center justify-between gap-4 border-b-4 border-[#d6a427]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white p-1.5 shrink-0">
                  <FieldingLogo variant="emblem" size="sm" className="w-full h-full" />
                </div>
                <div>
                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#d6a427]">
                    PLATAFORMA ACADÉMICA EN VIVO
                  </p>
                  <h2 className="mt-0.5 font-heading text-xl sm:text-2xl font-bold">
                    Fielding App • Acceso Institucional
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar portal Fielding App"
                className="w-10 h-10 inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 bg-[#FAFAF0]">
              <p className="text-sm text-[#334155] leading-relaxed mb-5">
                Selecciona tu perfil para ingresar a <strong>Fielding App</strong> — seguimiento
                curricular boliviano 4D, boletines oficiales, planificación PDC y comunicación
                escolar directa.
              </p>

              <div className="space-y-2.5">
                {FIELDING_APP_ROLES.map((role) => {
                  const Icon = ROLE_ICON_MAP[role.id];
                  const href = `${FIELDING_APP_URL}?role=${role.id}`;
                  return (
                    <a
                      key={role.id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 bg-white hover:bg-[#1b4e23] border border-[#C8CDD2]/75 hover:border-[#1b4e23] p-4 transition-all duration-200"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-[#FAFAF0] group-hover:bg-white/15 text-[#266b31] group-hover:text-[#d6a427] border border-[#C8CDD2]/70 group-hover:border-white/20 flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-heading text-sm font-bold text-[#0f172a] group-hover:text-white transition-colors">
                              {role.title}
                            </span>
                            <span className="font-heading text-[10px] font-bold uppercase tracking-wider bg-[#9ac29d]/30 group-hover:bg-[#d6a427] text-[#1b4e23] group-hover:text-[#112e16] px-2 py-0.5 transition-colors">
                              {role.badge}
                            </span>
                          </div>
                          <p className="text-xs text-[#334155] group-hover:text-white/85 mt-0.5 truncate transition-colors">
                            {role.subtitle}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#266b31] group-hover:text-[#d6a427] shrink-0 transition-colors" />
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-[#C8CDD2]/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <span className="text-xs text-[#334155]">
                  Soporte institucional:{' '}
                  <a
                    href={`mailto:${INSTITUTION_INFO.supportEmail}`}
                    className="font-semibold text-[#266b31] hover:underline"
                  >
                    {INSTITUTION_INFO.supportEmail}
                  </a>
                </span>
                <a
                  href={FIELDING_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#d6a427] hover:bg-[#c0901b] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.14em] px-6 py-3 inline-flex items-center gap-2 transition-colors"
                >
                  <span>IR A FIELDING APP</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
 * 4. ARTICLE DETAIL MODAL
 * ========================================================================== */
interface ArticleDetailModalProps {
  article: NewsEventItem | null;
  onClose: () => void;
  onOpenTour: () => void;
}

export const ArticleDetailModal: React.FC<ArticleDetailModalProps> = ({
  article,
  onClose,
  onOpenTour,
}) => {
  const prefersReducedMotion = useReducedMotion();
  useEscapeClose(Boolean(article), onClose);

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={article.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-[#0f172a]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.article
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-white shadow-2xl border border-[#C8CDD2] overflow-hidden max-h-[92vh] overflow-y-auto"
          >
            <div className="relative aspect-[16/9] bg-[#133818]">
              <img
                src={article.media.src}
                alt={article.media.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/30" />
              <span
                className={`absolute top-5 left-5 font-heading text-[10px] font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full ${
                  article.kind === 'NOTICIA'
                    ? 'bg-white/90 text-[#1b4e23]'
                    : 'bg-[#d6a427] text-[#112e16]'
                }`}
              >
                {article.kind}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar artículo"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white inline-flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#334155] mb-4">
                <span className="inline-flex items-center gap-1.5 font-heading font-semibold uppercase tracking-wider text-[#266b31]">
                  <Calendar className="w-3.5 h-3.5" />
                  {article.day} de {article.month.toLowerCase()}, {article.year}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#266b31]" />
                  {article.location}
                </span>
              </div>

              <h2 className="font-heading text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#0f172a] leading-snug">
                {article.title}
              </h2>

              <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-[#334155] leading-[1.8]">
                {article.fullStory.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 p-5 bg-[#FAFAF0] border-l-4 border-[#266b31]">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#1b4e23] mb-2">
                  DESTACADOS
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#334155]">
                  {article.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#266b31] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#C8CDD2]/60 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTour();
                  }}
                  className="bg-[#d6a427] hover:bg-[#c0901b] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.14em] px-7 py-3.5 transition-colors"
                >
                  CONOCER EL COLEGIO
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#334155] hover:text-[#0f172a] px-4 py-3"
                >
                  CERRAR
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
 * 5. FULL NEWS & EVENTS ARCHIVE MODAL
 * ========================================================================== */
interface NewsArchiveModalProps {
  open: boolean;
  onClose: () => void;
  onSelectArticle: (item: NewsEventItem) => void;
}

export const NewsArchiveModal: React.FC<NewsArchiveModalProps> = ({
  open,
  onClose,
  onSelectArticle,
}) => {
  const [filter, setFilter] = useState<'TODOS' | NewsEventKind>('TODOS');
  const prefersReducedMotion = useReducedMotion();
  useEscapeClose(open, onClose);

  const items =
    filter === 'TODOS' ? NEWS_EVENTS : NEWS_EVENTS.filter((item) => item.kind === filter);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Archivo completo de noticias y eventos"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-[#0f172a]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-[#FAFAF0] shadow-2xl border border-[#C8CDD2] overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="bg-[#1b4e23] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4 border-b-4 border-[#d6a427]">
              <div>
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#d6a427]">
                  COMUNIDAD FIELDING BOLIVIA
                </p>
                <h2 className="mt-1 font-heading text-xl sm:text-2xl font-bold">
                  Noticias y Eventos Destacados
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {(['TODOS', 'NOTICIA', 'EVENTO'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`font-heading text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 transition-colors ${
                      filter === tab
                        ? 'bg-[#d6a427] text-[#112e16]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {tab === 'TODOS' ? 'Todos' : tab === 'NOTICIA' ? 'Noticias' : 'Eventos'}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar archivo de noticias"
                  className="ml-2 w-10 h-10 inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectArticle(item);
                  }}
                  className="group bg-white border border-[#C8CDD2]/65 hover:border-[#266b31] text-left flex flex-col transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#133818]">
                    <img
                      src={item.media.src}
                      alt={item.media.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-editorial"
                    />
                    <span
                      className={`absolute top-3 left-3 font-heading text-[10px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full ${
                        item.kind === 'NOTICIA'
                          ? 'bg-white/90 text-[#1b4e23]'
                          : 'bg-[#d6a427] text-[#112e16]'
                      }`}
                    >
                      {item.kind}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-[#266b31]">
                      {item.day} {item.month} {item.year}
                    </span>
                    <h3 className="mt-2 font-heading text-sm font-bold uppercase text-[#0f172a] group-hover:text-[#266b31] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#334155] leading-relaxed flex-1">
                      {item.excerpt}
                    </p>
                    <span className="mt-4 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#266b31] editorial-underline self-start">
                      LEER MÁS
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
