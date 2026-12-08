import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  FileText,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Users,
} from 'lucide-react';
import {
  ADMISSION_TRACKS_2027,
  COURSE_OPTION_GROUPS_2027,
  FORMULARIO_2027_PDF_URL,
  INSTITUTION_INFO,
  WHATSAPP_ADMIN_NUMBER,
  WHATSAPP_CONTACT_URL,
} from '../data/fieldingData';
import type { AdmissionStep, AdmissionTrackId } from '../types/portal';
import { FieldingLogo } from './FieldingLogo';

type FormMode = 'continuidad' | 'preinscripcion';
type PreinscriptionKind = 'Alumno Nuevo' | 'Alumno de Traslado';

const STEP_ICON_MAP: Record<AdmissionStep['icon'], React.ComponentType<{ className?: string }>> = {
  form: ClipboardList,
  docs: FileText,
  payment: CreditCard,
  interview: Users,
};

function getTodayIsoLocal(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateDisplay(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export const AdmissionsSection: React.FC = () => {
  const [openTrackId, setOpenTrackId] = useState<AdmissionTrackId>('regular');
  const [formMode, setFormMode] = useState<FormMode>('continuidad');
  const [preKind, setPreKind] = useState<PreinscriptionKind>('Alumno Nuevo');

  const [studentName, setStudentName] = useState('');
  const [courseLevel, setCourseLevel] = useState('1ra Sección (Inicial)');
  const [guardianName, setGuardianName] = useState('');
  const [phone, setPhone] = useState('');
  const [formDate, setFormDate] = useState<string>(() => getTodayIsoLocal());
  const [originSchoolOrNotes, setOriginSchoolOrNotes] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const [formError, setFormError] = useState('');
  const [copied, setCopied] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<{
    studentName: string;
    courseLevel: string;
    guardianName: string;
    phone: string;
    modeLabel: string;
    messageText: string;
    whatsappHref: string;
  } | null>(null);

  const prefersReducedMotion = useReducedMotion();

  const confirmationSentence = useMemo(
    () =>
      formMode === 'continuidad'
        ? 'Confirmo que mi hijo(a) continuará sus estudios en el Colegio Fielding Bolivia durante la gestión 2027.'
        : 'Solicito la preinscripción de mi hijo(a) en el Colegio Fielding Bolivia para la gestión 2027.',
    [formMode]
  );

  const handleToggleTrack = (id: AdmissionTrackId) => {
    setOpenTrackId(id);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanStudent = studentName.trim();
    const cleanGuardian = guardianName.trim();
    const cleanPhone = phone.trim();
    const cleanNotes = originSchoolOrNotes.trim();

    if (!cleanStudent) {
      setFormError('Por favor ingresa el nombre completo del estudiante.');
      return;
    }
    if (!cleanGuardian) {
      setFormError('Por favor ingresa el nombre del padre, madre o tutor.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setFormError('Ingresa un número de celular de contacto válido (mínimo 7 dígitos).');
      return;
    }
    if (!formDate) {
      setFormError('Selecciona la fecha del formulario.');
      return;
    }
    if (!confirmed) {
      setFormError('Debes marcar la casilla de confirmación de conformidad para enviar el formulario.');
      return;
    }

    const modeLabel =
      formMode === 'continuidad'
        ? 'Confirmación de Continuidad 2027 (Estudiante Regular)'
        : `Preinscripción / Postulación 2027 (${preKind})`;

    const lines = [
      'FORMULARIO GESTIÓN 2027 — COLEGIO FIELDING BOLIVIA',
      'Unidad Educativa Fielding Bolivia · "¡Fielding, una educación para la vida!"',
      '',
      `Modalidad: ${modeLabel}`,
      `Nombre completo del estudiante: ${cleanStudent}`,
      `Curso / Nivel para 2027: ${courseLevel}`,
      `Nombre del padre, madre o tutor: ${cleanGuardian}`,
      `Celular de contacto: ${cleanPhone}`,
      `Fecha: ${formatDateDisplay(formDate)}`,
    ];

    if (formMode === 'preinscripcion' && cleanNotes) {
      lines.push(`Unidad educativa de procedencia / Consulta: ${cleanNotes}`);
    }

    lines.push(`Confirmación: ${confirmationSentence}`);
    lines.push('');
    lines.push(`Sede oficial: ${INSTITUTION_INFO.address}`);

    const messageText = lines.join('\n');
    const whatsappHref = `https://wa.me/${WHATSAPP_ADMIN_NUMBER}?text=${encodeURIComponent(
      messageText
    )}`;

    setFormError('');
    setCopied(false);
    setSubmittedPayload({
      studentName: cleanStudent,
      courseLevel,
      guardianName: cleanGuardian,
      phone: cleanPhone,
      modeLabel,
      messageText,
      whatsappHref,
    });

    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback copy via temporary textarea
      const ta = document.createElement('textarea');
      ta.value = submittedPayload.messageText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleResetForm = () => {
    setSubmittedPayload(null);
    setStudentName('');
    setGuardianName('');
    setPhone('');
    setOriginSchoolOrNotes('');
    setConfirmed(false);
    setFormError('');
    setCopied(false);
    setFormDate(getTodayIsoLocal());
  };

  return (
    <section id="admisiones" className="relative bg-white py-20 lg:py-28">
      {/* Vertical Institutional Green Margin Accent Line */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-8 xl:left-14 top-10 bottom-10 w-[3px] bg-[#266b31]"
      />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-20 xl:pl-24 lg:pr-14">
        {/* Top Editorial Admissions Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#0f172a]">
              SER PARTE DE FIELDING • GESTIÓN 2027
            </p>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0f172a]">
              Admisiones y <span className="text-[#266b31]">Continuidad 2027</span>
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <p className="text-[15px] sm:text-base text-[#334155] leading-[1.75] max-w-2xl">
              En la <strong>Unidad Educativa Fielding Bolivia</strong> ofrecemos formación integral
              en <strong>Nivel Inicial (1ra y 2da Sección)</strong>, <strong>Primaria</strong> y{' '}
              <strong>Secundaria</strong>. Invitamos a nuestras familias regulares y nuevas a
              completar el <strong>Formulario Gestión 2027</strong> o comunicarse directamente con
              Administración en <strong>{INSTITUTION_INFO.address}</strong>.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 text-xs text-[#334155]">
                <Phone className="w-3.5 h-3.5 text-[#266b31]" />
                <span>
                  Secretaría / WhatsApp:{' '}
                  <a
                    href={WHATSAPP_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1b4e23] hover:underline tabular-nums"
                  >
                    {INSTITUTION_INFO.phone}
                  </a>{' '}
                  • {INSTITUTION_INFO.hours}
                </span>
              </div>

              <a
                href={WHATSAPP_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-[#d6a427] hover:bg-[#c0901b] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.16em] px-6 py-3.5 transition-all duration-200 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>CONTÁCTANOS</span>
              </a>
            </div>
          </div>
        </div>

        {/* Integrated Admissions 2027 Workspace: Requirements Accordion + Formulario Gestión 2027 */}
        <div className="mt-14 pt-12 border-t border-[#C8CDD2]/60 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Requisitos de Admisión 2027 */}
          <div id="requisitos-2027" className="lg:col-span-6 scroll-mt-28">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#266b31]">
                  GESTIÓN 2027 • MODALIDADES
                </p>
                <h3 className="mt-1.5 font-heading text-2xl sm:text-[26px] font-bold tracking-tight text-[#0f172a]">
                  Requisitos y Modalidades 2027
                </h3>
              </div>
              <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] bg-[#FAFAF0] border border-[#C8CDD2]/70 px-3 py-1.5">
                {INSTITUTION_INFO.street}
              </span>
            </div>

            <div className="space-y-3" role="region" aria-label="Requisitos de Admisión 2027">
              {ADMISSION_TRACKS_2027.map((track) => {
                const isOpen = openTrackId === track.id;
                return (
                  <div
                    key={track.id}
                    className={`border transition-colors duration-200 ${
                      isOpen ? 'border-[#1b4e23]' : 'border-[#C8CDD2]/80'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleTrack(track.id)}
                      aria-expanded={isOpen}
                      aria-controls={`admission-panel-${track.id}`}
                      className={`w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#1b4e23] text-white'
                          : 'bg-[#FAFAF0] hover:bg-[#9ac29d]/20 text-[#0f172a]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-6 h-6 inline-flex items-center justify-center shrink-0 ${
                            isOpen ? 'text-[#d6a427]' : 'text-[#266b31]'
                          }`}
                        >
                          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </span>
                        <span
                          className={`font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.12em] ${
                            isOpen ? 'text-[#d6a427]' : 'text-[#1b4e23]'
                          }`}
                        >
                          {track.label}
                        </span>
                      </div>

                      <span
                        className={`hidden sm:inline-block font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 shrink-0 ${
                          isOpen
                            ? 'bg-white/15 text-[#FAFAF0]'
                            : 'bg-white text-[#334155] border border-[#C8CDD2]/70'
                        }`}
                      >
                        {track.badge}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`admission-panel-${track.id}`}
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden bg-white"
                        >
                          <div className="p-5 sm:p-7">
                            <p className="text-xs sm:text-sm text-[#334155] leading-relaxed mb-6 pb-4 border-b border-[#C8CDD2]/45">
                              {track.summary}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                              {track.steps.map((step) => {
                                const StepIcon = STEP_ICON_MAP[step.icon];
                                return (
                                  <div
                                    key={step.stepNumber}
                                    className="bg-[#FAFAF0] border border-[#C8CDD2]/65 p-5 flex flex-col"
                                  >
                                    <div className="flex items-center justify-between gap-2 mb-3">
                                      <span className="w-9 h-9 bg-[#1b4e23] text-[#d6a427] inline-flex items-center justify-center">
                                        <StepIcon className="w-4 h-4" />
                                      </span>
                                      <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#266b31] tabular-nums">
                                        PASO {step.stepNumber}
                                      </span>
                                    </div>

                                    <h4 className="font-heading text-sm font-bold text-[#0f172a]">
                                      {step.title}
                                    </h4>
                                    <p className="mt-1.5 text-xs text-[#334155] leading-relaxed">
                                      {step.description}
                                    </p>

                                    {step.documents && (
                                      <ul className="mt-3 space-y-1.5 text-xs text-[#0f172a]">
                                        {step.documents.map((doc) => (
                                          <li key={doc} className="flex items-start gap-2">
                                            <span
                                              aria-hidden="true"
                                              className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#266b31] shrink-0"
                                            />
                                            <span>{doc}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Nuevo «Formulario Gestión 2027» conectado directo a WhatsApp (+591 72893007) */}
          <div
            id="formulario-gestion-2027"
            className="lg:col-span-6 scroll-mt-28 bg-[#FAFAF0] border border-[#C8CDD2]/80 border-t-4 border-t-[#266b31] p-6 sm:p-8 shadow-[0_12px_36px_rgba(15,23,42,0.05)]"
          >
            <div id="preinscripcion-2027" className="scroll-mt-28 flex items-start justify-between gap-4">
              <div>
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#266b31]">
                  UNIDAD EDUCATIVA FIELDING BOLIVIA
                </p>
                <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#0f172a]">
                  Formulario Gestión 2027
                </h3>
                <p className="mt-1 font-script text-lg font-bold text-[#266b31]">
                  “¡Fielding, una educación para la vida!”
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-white border border-[#C8CDD2]/70 p-1.5 shrink-0 hidden sm:flex items-center justify-center">
                <FieldingLogo variant="emblem" size="sm" className="w-full h-full" />
              </div>
            </div>

            {/* Dual Mode Tabs: Continuidad 2027 vs Preinscripción 2027 */}
            <div
              role="tablist"
              aria-label="Modalidades del Formulario Gestión 2027"
              className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white p-1.5 border border-[#C8CDD2]/80"
            >
              <button
                type="button"
                role="tab"
                aria-selected={formMode === 'continuidad'}
                onClick={() => {
                  setFormMode('continuidad');
                  setSubmittedPayload(null);
                  setFormError('');
                }}
                className={`px-3.5 py-2.5 text-left transition-all duration-200 ${
                  formMode === 'continuidad'
                    ? 'bg-[#1b4e23] text-white'
                    : 'bg-transparent text-[#334155] hover:bg-[#FAFAF0]'
                }`}
              >
                <span className="block font-heading text-[11px] font-bold uppercase tracking-[0.12em]">
                  Continuidad 2027
                </span>
                <span
                  className={`block text-[11px] mt-0.5 ${
                    formMode === 'continuidad' ? 'text-[#d6a427]' : 'text-[#334155]/80'
                  }`}
                >
                  Estudiantes Regulares
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={formMode === 'preinscripcion'}
                onClick={() => {
                  setFormMode('preinscripcion');
                  setSubmittedPayload(null);
                  setFormError('');
                }}
                className={`px-3.5 py-2.5 text-left transition-all duration-200 ${
                  formMode === 'preinscripcion'
                    ? 'bg-[#1b4e23] text-white'
                    : 'bg-transparent text-[#334155] hover:bg-[#FAFAF0]'
                }`}
              >
                <span className="block font-heading text-[11px] font-bold uppercase tracking-[0.12em]">
                  Preinscripción 2027
                </span>
                <span
                  className={`block text-[11px] mt-0.5 ${
                    formMode === 'preinscripcion' ? 'text-[#d6a427]' : 'text-[#334155]/80'
                  }`}
                >
                  Alumnos Nuevos o Traslado
                </span>
              </button>
            </div>

            {submittedPayload ? (
              <div
                role="status"
                className="mt-6 bg-white border border-[#9ac29d] p-6 space-y-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#266b31] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading text-base font-bold text-[#1b4e23]">
                      ¡Formulario Listo y Enviado a WhatsApp!
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-[#334155] leading-relaxed">
                      Registramos los datos de <strong>{submittedPayload.studentName}</strong> (
                      <strong>{submittedPayload.courseLevel}</strong>) para{' '}
                      <strong>{submittedPayload.modeLabel}</strong>. Se abrió WhatsApp hacia
                      Administración (<strong>{INSTITUTION_INFO.phone}</strong>).
                    </p>
                  </div>
                </div>

                {/* Message Preview + Copy Utility for Desktop */}
                <div className="bg-[#FAFAF0] border border-[#C8CDD2]/75 p-4">
                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#266b31] mb-2">
                    Resumen del mensaje generado
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-[#0f172a] leading-relaxed">
                    {submittedPayload.messageText}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={submittedPayload.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#d6a427] hover:bg-[#c0901b] text-[#112e16] font-heading text-xs font-bold uppercase tracking-[0.14em] py-3.5 px-4 inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Abrir WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="flex-1 bg-white hover:bg-[#FAFAF0] text-[#1b4e23] border border-[#266b31] font-heading text-xs font-bold uppercase tracking-[0.14em] py-3.5 px-4 inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#266b31]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? '¡Mensaje Copiado!' : 'Copiar mensaje'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="w-full bg-[#1b4e23] hover:bg-[#266b31] text-white font-heading text-xs font-bold uppercase tracking-[0.14em] py-3.5 px-5 transition-colors"
                >
                  ENVIAR OTRO REGISTRO 2027
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="mt-5 space-y-4" noValidate>
                <p className="text-xs text-[#334155] leading-relaxed">
                  {formMode === 'continuidad'
                    ? 'Completa los datos oficiales de Confirmación de Continuidad para reservar la vacante de tu hijo(a) en la gestión 2027.'
                    : 'Registra la postulación de alumno nuevo o traslado para la gestión 2027 y coordina la entrevista directamente con Secretaría.'}
                </p>

                {formError && (
                  <div
                    role="alert"
                    className="p-3 bg-red-50 border border-red-200 text-xs font-semibold text-red-700"
                  >
                    {formError}
                  </div>
                )}

                {formMode === 'preinscripcion' && (
                  <div>
                    <span className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5">
                      Tipo de Postulación *
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Alumno Nuevo', 'Alumno de Traslado'] as const).map((kind) => (
                        <button
                          key={kind}
                          type="button"
                          onClick={() => setPreKind(kind)}
                          className={`py-2.5 px-3 border font-heading text-[11px] font-bold uppercase tracking-wider transition-colors ${
                            preKind === kind
                              ? 'bg-[#266b31] text-white border-[#266b31]'
                              : 'bg-white text-[#334155] border-[#C8CDD2] hover:border-[#266b31]'
                          }`}
                        >
                          {kind}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="g2027-student"
                    className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                  >
                    Nombre completo del estudiante *
                  </label>
                  <input
                    id="g2027-student"
                    name="studentName"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Ej. Valentina Rojas Mendoza"
                    className="w-full h-11 px-3.5 bg-white border border-[#C8CDD2] text-sm text-[#0f172a] placeholder:text-[#334155]/60 focus:border-[#266b31] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="g2027-course"
                    className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                  >
                    {formMode === 'continuidad'
                      ? 'Curso actual / Nivel para 2027 *'
                      : 'Curso / Nivel de postulación 2027 *'}
                  </label>
                  <select
                    id="g2027-course"
                    name="courseLevel"
                    value={courseLevel}
                    onChange={(e) => setCourseLevel(e.target.value)}
                    className="w-full h-11 px-3.5 bg-white border border-[#C8CDD2] text-sm text-[#0f172a] focus:border-[#266b31] transition-colors"
                    required
                  >
                    {COURSE_OPTION_GROUPS_2027.map((group) => (
                      <optgroup key={group.groupLabel} label={group.groupLabel}>
                        {group.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="g2027-guardian"
                    className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                  >
                    Nombre del padre, madre o tutor *
                  </label>
                  <input
                    id="g2027-guardian"
                    name="guardianName"
                    type="text"
                    value={guardianName}
                    onChange={(e) => {
                      setGuardianName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Ej. Carlos Rojas Terán"
                    className="w-full h-11 px-3.5 bg-white border border-[#C8CDD2] text-sm text-[#0f172a] placeholder:text-[#334155]/60 focus:border-[#266b31] transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="g2027-phone"
                      className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                    >
                      Celular de contacto *
                    </label>
                    <input
                      id="g2027-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="Ej. 72893007"
                      className="w-full h-11 px-3.5 bg-white border border-[#C8CDD2] text-sm text-[#0f172a] placeholder:text-[#334155]/60 focus:border-[#266b31] transition-colors tabular-nums"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="g2027-date"
                      className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                    >
                      Fecha *
                    </label>
                    <input
                      id="g2027-date"
                      name="formDate"
                      type="date"
                      value={formDate}
                      onChange={(e) => {
                        setFormDate(e.target.value);
                        if (formError) setFormError('');
                      }}
                      className="w-full h-11 px-3.5 bg-white border border-[#C8CDD2] text-sm text-[#0f172a] focus:border-[#266b31] transition-colors tabular-nums"
                      required
                    />
                  </div>
                </div>

                {formMode === 'preinscripcion' && (
                  <div>
                    <label
                      htmlFor="g2027-notes"
                      className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                    >
                      Unidad Educativa de procedencia / Consulta (Opcional)
                    </label>
                    <textarea
                      id="g2027-notes"
                      name="originSchoolOrNotes"
                      rows={2}
                      value={originSchoolOrNotes}
                      onChange={(e) => setOriginSchoolOrNotes(e.target.value)}
                      placeholder="Indícanos colegio anterior (si aplica) o dudas para Administración..."
                      className="w-full p-3 bg-white border border-[#C8CDD2] text-sm text-[#0f172a] placeholder:text-[#334155]/60 focus:border-[#266b31] transition-colors resize-none"
                    />
                  </div>
                )}

                <label className="flex items-start gap-3 p-3.5 bg-white border border-[#C8CDD2]/80 cursor-pointer hover:border-[#266b31] transition-colors">
                  <input
                    id="g2027-confirm"
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => {
                      setConfirmed(e.target.checked);
                      if (formError) setFormError('');
                    }}
                    className="mt-0.5 w-4 h-4 accent-[#266b31] shrink-0"
                    required
                  />
                  <span className="text-xs text-[#0f172a] leading-relaxed">
                    {confirmationSentence}
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-[#1b4e23] hover:bg-[#266b31] active:scale-[0.99] text-white font-heading text-xs font-bold uppercase tracking-[0.14em] py-4 px-5 inline-flex items-center justify-center gap-2.5 transition-all duration-200 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#d6a427]" />
                  <span>Enviar por WhatsApp a Administración</span>
                </button>

                <div className="pt-2 border-t border-[#C8CDD2]/50 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#334155]">
                  <span>WhatsApp directo: {INSTITUTION_INFO.phone}</span>
                  <a
                    href={FORMULARIO_2027_PDF_URL}
                    download="Formulario-Gestion-2027-Colegio-Fielding.pdf"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1b4e23] hover:text-[#266b31] hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar Formulario PDF</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
