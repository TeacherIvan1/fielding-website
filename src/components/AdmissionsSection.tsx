import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  FileText,
  Minus,
  Phone,
  Plus,
  Send,
  Users,
} from 'lucide-react';
import { ADMISSION_TRACKS_2027, INSTITUTION_INFO } from '../data/fieldingData';
import type { AdmissionStep, AdmissionTrackId } from '../types/portal';

interface AdmissionsSectionProps {
  onOpenTour: () => void;
}

const STEP_ICON_MAP: Record<AdmissionStep['icon'], React.ComponentType<{ className?: string }>> = {
  form: ClipboardList,
  docs: FileText,
  payment: CreditCard,
  interview: Users,
};

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({ onOpenTour }) => {
  const [openTrackId, setOpenTrackId] = useState<AdmissionTrackId>('nuevo');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [educationLevel, setEducationLevel] = useState('Nivel Inicial');
  const [inquiry, setInquiry] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    fullName: string;
    email: string;
    phone: string;
    educationLevel: string;
  } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleToggleTrack = (id: AdmissionTrackId) => {
    setOpenTrackId(id);
  };

  const handlePreinscriptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (!cleanName || !cleanEmail || !cleanPhone) {
      setFormError('Por favor completa Nombres y Apellidos, Email y Celular.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Ingresa un correo electrónico válido (ej. familia@correo.com).');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setFormError('Ingresa un número de celular válido (mínimo 7 dígitos).');
      return;
    }

    setFormError('');
    setSubmittedRecord({
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      educationLevel,
    });
    setFullName('');
    setEmail('');
    setPhone('');
    setInquiry('');
  };

  return (
    <section id="admisiones" className="relative bg-white py-20 lg:py-28">
      {/* Vertical Institutional Green Margin Accent Line (matching reference frame_010) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-8 xl:left-14 top-10 bottom-10 w-[3px] bg-[#266b31]"
      />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-20 xl:pl-24 lg:pr-14">
        {/* Top Editorial Admissions Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#0f172a]">
              SER PARTE DE FIELDING
            </p>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0f172a]">
              Proceso de <span className="text-[#266b31]">Admisión</span>
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <p className="text-[15px] sm:text-base text-[#334155] leading-[1.75] max-w-2xl">
              En el <strong>{INSTITUTION_INFO.name}</strong> nos enorgullece ofrecer una educación
              integral basada en valores, conciencia ambiental, innovación y excelencia académica.
              Invitamos a las familias de Sucre a recorrer nuestras instalaciones en{' '}
              <strong>{INSTITUTION_INFO.street}</strong> y completar su preinscripción para la{' '}
              <strong>{INSTITUTION_INFO.academicYear}</strong>.
            </p>

            {/* Bottom-right "CONOCER MÁS →" circular action matching reference frame_010 */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 text-xs text-[#334155]">
                <Phone className="w-3.5 h-3.5 text-[#266b31]" />
                <span>
                  Secretaría:{' '}
                  <a
                    href={INSTITUTION_INFO.phoneHref}
                    className="font-semibold text-[#1b4e23] hover:underline tabular-nums"
                  >
                    {INSTITUTION_INFO.phone}
                  </a>{' '}
                  • {INSTITUTION_INFO.hours}
                </span>
              </div>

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

        {/* Integrated Admissions 2027 Workspace: Requirements Accordion + Preinscripción Form */}
        <div className="mt-14 pt-12 border-t border-[#C8CDD2]/60 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Requisitos de Admisión 2027 (Alumno Nuevo, Traslado, Regular) */}
          <div id="requisitos-2027" className="lg:col-span-7 scroll-mt-28">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#266b31]">
                  GESTIÓN 2027 • MODALIDADES
                </p>
                <h3 className="mt-1.5 font-heading text-2xl sm:text-[26px] font-bold tracking-tight text-[#0f172a]">
                  Requisitos de Admisión 2027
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
                          className={`font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.14em] ${
                            isOpen ? 'text-[#d6a427]' : 'text-[#1b4e23]'
                          }`}
                        >
                          {track.label}
                        </span>
                      </div>

                      <span
                        className={`hidden sm:inline-block font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 ${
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

          {/* Right Column: Formulario de Preinscripción 2027 */}
          <div
            id="preinscripcion-2027"
            className="lg:col-span-5 scroll-mt-28 bg-[#FAFAF0] border border-[#C8CDD2]/80 border-t-4 border-t-[#266b31] p-6 sm:p-8"
          >
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#266b31]">
              INSCRIPCIÓN EN LÍNEA
            </p>
            <h3 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-[#0f172a]">
              Formulario de Preinscripción
            </h3>
            <p className="mt-2 text-xs sm:text-[13.5px] text-[#334155] leading-relaxed">
              Completa tus datos para registrar a tu hijo(a) en la Gestión 2027. Nuestro equipo de
              Secretaría se pondrá en contacto contigo con los siguientes pasos.
            </p>

            {submittedRecord ? (
              <div
                role="status"
                className="mt-6 bg-white border border-[#9ac29d] p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#266b31] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading text-base font-bold text-[#1b4e23]">
                      ¡Preinscripción 2027 Registrada!
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-[#334155] leading-relaxed">
                      Gracias, <strong>{submittedRecord.fullName}</strong>. Recibimos tu solicitud
                      para <strong>{submittedRecord.educationLevel}</strong> y te contactaremos al{' '}
                      <strong className="tabular-nums">{submittedRecord.phone}</strong> o a{' '}
                      <strong>{submittedRecord.email}</strong>.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#C8CDD2]/50 text-xs text-[#334155] flex flex-col gap-1">
                  <span>
                    Entrega de documentos: <strong>{INSTITUTION_INFO.address}</strong>
                  </span>
                  <span>Horario de atención: {INSTITUTION_INFO.hours}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="w-full bg-[#1b4e23] hover:bg-[#266b31] text-white font-heading text-xs font-bold uppercase tracking-[0.14em] py-3.5 px-5 transition-colors"
                >
                  REGISTRAR OTRO ESTUDIANTE
                </button>
              </div>
            ) : (
              <form onSubmit={handlePreinscriptionSubmit} className="mt-6 space-y-4" noValidate>
                {formError && (
                  <div
                    role="alert"
                    className="p-3 bg-red-50 border border-red-200 text-xs font-semibold text-red-700"
                  >
                    {formError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="pre-fullname"
                    className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                  >
                    Nombres y Apellidos *
                  </label>
                  <input
                    id="pre-fullname"
                    name="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Nombre completo del estudiante o tutor"
                    className="w-full h-11 px-3.5 bg-white border border-[#C8CDD2] text-sm text-[#0f172a] placeholder:text-[#334155]/60 focus:border-[#266b31] transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pre-email"
                      className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="pre-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="familia@correo.com"
                      className="w-full h-11 px-3.5 bg-white border border-[#C8CDD2] text-sm text-[#0f172a] placeholder:text-[#334155]/60 focus:border-[#266b31] transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pre-phone"
                      className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                    >
                      Celular *
                    </label>
                    <input
                      id="pre-phone"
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
                </div>

                <div>
                  <label
                    htmlFor="pre-level"
                    className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                  >
                    Nivel Educativo *
                  </label>
                  <select
                    id="pre-level"
                    name="educationLevel"
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    className="w-full h-11 px-3.5 bg-white border border-[#C8CDD2] text-sm text-[#0f172a] focus:border-[#266b31] transition-colors"
                  >
                    <option value="Nivel Inicial">Nivel Inicial (Primera / Segunda Sección)</option>
                    <option value="Nivel Primario (1° a 6°)">Nivel Primario (1° a 6°)</option>
                    <option value="Nivel Secundario (1° a 6°)">Nivel Secundario (1° a 6°)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pre-inquiry"
                    className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#0f172a] mb-1.5"
                  >
                    Consultas
                  </label>
                  <textarea
                    id="pre-inquiry"
                    name="inquiry"
                    rows={3}
                    value={inquiry}
                    onChange={(e) => setInquiry(e.target.value)}
                    placeholder="Indícanos el curso de interés, dudas sobre documentos o solicitud de visita..."
                    className="w-full p-3.5 bg-white border border-[#C8CDD2] text-sm text-[#0f172a] placeholder:text-[#334155]/60 focus:border-[#266b31] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1b4e23] hover:bg-[#266b31] active:scale-[0.99] text-white font-heading text-xs font-bold uppercase tracking-[0.16em] py-4 px-6 inline-flex items-center justify-center gap-2 transition-all duration-200"
                >
                  <Send className="w-3.5 h-3.5 text-[#d6a427]" />
                  <span>ENVIAR PREINSCRIPCIÓN 2027</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
