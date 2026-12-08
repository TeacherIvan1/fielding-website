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
  MessageCircle,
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
  WHATSAPP_CONTACT_URL,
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
  onOpenPortal: () => void;
  onSelectArticle: (item: NewsEventItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onOpenPortal,
  onSelectArticle,
}) => {
  const [query, setQuery] = useState('');
  const prefersReducedMotion = useReducedMotion();
  useEscapeClose(open, onClose);

  const catalog: SearchableEntry[] = useMemo(
    () => [
      {
        id: 'sec-niveles',
        title: 'Niveles Educativos: Inicial (1ra y 2da Sección), Primaria y Secundaria',
        category: 'Oferta 2027',
        snippet:
          'Estimulación temprana en 1ra Sección, aprestamiento en 2da Sección, Primaria STEAM y Secundaria bilingüe MCER A1–C1.',
        targetId: '#niveles-educativos',
        action: 'scroll',
      },
      {
        id: 'sec-formulario',
        title: 'Formulario Gestión 2027 — Continuidad y Preinscripción vía WhatsApp',
        category: 'Admisiones 2027',
        snippet:
          'Confirmación de Continuidad para estudiantes regulares y Preinscripción para alumnos nuevos o traslado (+591 72893007).',
        targetId: '#formulario-gestion-2027',
        action: 'scroll',
      },
      {
        id: 'sec-vida',
        title: 'Vida Institucional · Galería Fotográfica Real 2026',
        category: 'Galería 2026',
        snippet:
          'Carrusel interactivo con fotografías reales de VI Aniversario, Robótica, FICAM, Arte y salidas ecológicas.',
        targetId: '#vida-institucional',
        action: 'scroll',
      },
      {
        id: 'sec-about',
        title: 'Sobre Nosotros — Enfoque STEAM, Valores y Clubes',
        category: 'Institucional',
        snippet:
          'Aprendizaje Basado en Proyectos, Brigada Ecológica, Club de Computación, Club de Inglés MCER y Robótica.',
        targetId: '#enfoque-educativo',
        action: 'scroll',
      },
      {
        id: 'sec-whatsapp',
        title: 'Contáctanos por WhatsApp — Calle Arenales #210, Sucre',
        category: 'Contacto Directo',
        snippet: `Atención administrativa directa al ${INSTITUTION_INFO.phone} • ${INSTITUTION_INFO.email}.`,
        action: 'whatsapp',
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
        category: n.kind === 'NOTICIA' ? 'Noticia 2026' : 'Evento 2026',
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
    if (entry.action === 'whatsapp') {
      window.open(WHATSAPP_CONTACT_URL, '_blank', 'noopener,noreferrer');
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
                placeholder="Buscar inicial, 2027, robótica, FICAM, inglés MCER, Fielding App..."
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
                  <em>inicial</em>, <em>2027</em>, <em>robótica</em> o <em>FICAM</em>.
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
 * 2. FIELDING APP PORTAL GATEWAY MODAL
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
 * 3. ARTICLE DETAIL MODAL
 * ========================================================================== */
interface ArticleDetailModalProps {
  article: NewsEventItem | null;
  onClose: () => void;
}

export const ArticleDetailModal: React.FC<ArticleDetailModalProps> = ({
  article,
  onClose,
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
                style={{ objectPosition: article.media.objectPosition ?? 'center 25%' }}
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
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#d6a427] hover:bg-[#c0901b] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.14em] px-7 py-3.5 inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>CONTÁCTANOS</span>
                </a>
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
 * 4. FULL NEWS & EVENTS ARCHIVE MODAL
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
          aria-label="Archivo completo de noticias y eventos 2026"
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
                  COMUNIDAD FIELDING BOLIVIA • GESTIÓN 2026
                </p>
                <h2 className="mt-1 font-heading text-xl sm:text-2xl font-bold">
                  Noticias y Eventos Destacados 2026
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
                      style={{ objectPosition: item.media.objectPosition ?? 'center 25%' }}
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
