import type {
  AcademicLevel,
  AdmissionTrack,
  CourseOptionGroup,
  DownloadableGuide,
  EducationalPillar,
  ExtracurricularClub,
  FieldingAppRole,
  HeroSlide,
  InstitutionalCarouselSlide,
  MediaAssetRef,
  NavSection,
  NewsEventItem,
  OfficialExternalLink,
  PillarCard,
  QuickLinkItem,
  SocialLink,
} from '../types/portal';

export const FIELDING_APP_URL =
  import.meta.env.VITE_FIELDING_APP_URL || 'https://teacherivan1.github.io/fielding-project/';

export const WHATSAPP_ADMIN_NUMBER = '59172893007';

export const WHATSAPP_CONTACT_URL =
  'https://wa.me/59172893007?text=Hola%20Colegio%20Fielding%20Bolivia%2C%20quisiera%20recibir%20informaci%C3%B3n%20sobre%20la%20gesti%C3%B3n%202027.';

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Calle+Arenales+210+Sucre+Bolivia';

export const FORMULARIO_2027_PDF_URL = './docs/formulario-gestion-2027.pdf';

export const OFFICIAL_SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    handle: '/ColegioFielding',
    url: 'https://www.facebook.com/ColegioFielding/',
    ariaLabel: 'Visitar página oficial de Colegio Fielding Bolivia en Facebook',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@colegio_fielding',
    url: 'https://www.instagram.com/colegio_fielding/',
    ariaLabel: 'Visitar perfil oficial de Colegio Fielding Bolivia en Instagram',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@colegiofielding',
    url: 'https://www.tiktok.com/@colegiofielding',
    ariaLabel: 'Visitar perfil oficial de Colegio Fielding Bolivia en TikTok',
  },
] as const;

export const OFFICIAL_EDUCATION_LINKS: readonly OfficialExternalLink[] = [
  {
    id: 'minedu',
    label: 'Ministerio de Educación',
    url: 'https://www.minedu.gob.bo/',
  },
  {
    id: 'dde-chuquisaca',
    label: 'Dirección Departamental de Educación de Chuquisaca',
    url: 'https://ddechuquisaca.gob.bo/',
  },
] as const;

export const INSTITUTION_INFO = {
  name: 'Colegio Fielding Bolivia',
  shortName: 'Fielding Bolivia',
  city: 'Sucre, Chuquisaca, Bolivia',
  street: 'Calle Arenales #210',
  address: 'Calle Arenales #210, Sucre, Bolivia',
  phone: '+591 72893007',
  phoneRaw: '72893007',
  phoneHref: 'tel:+59172893007',
  whatsappUrl: WHATSAPP_CONTACT_URL,
  mapsUrl: GOOGLE_MAPS_URL,
  email: 'colegiofielding@gmail.com',
  supportEmail: 'colegiofielding@gmail.com',
  hours: 'Lunes – Viernes: 8:00 a 13:00',
  motto: 'Una Educación para la Vida',
  anniversaryLabel: '6 AÑOS',
  anniversarySub: '2020 – 2026',
  copyrightYear: 2026,
  levels: 'Nivel Inicial (1ra y 2da Sección), Primaria y Secundaria',
  academicYear: 'Gestión 2027',
};

export const COURSE_OPTION_GROUPS_2027: readonly CourseOptionGroup[] = [
  {
    groupLabel: 'Nivel Inicial',
    options: ['1ra Sección (Inicial)', '2da Sección (Inicial)'],
  },
  {
    groupLabel: 'Nivel Primario',
    options: [
      '1° de Primaria',
      '2° de Primaria',
      '3° de Primaria',
      '4° de Primaria',
      '5° de Primaria',
      '6° de Primaria',
    ],
  },
  {
    groupLabel: 'Nivel Secundario',
    options: [
      '1° de Secundaria',
      '2° de Secundaria',
      '3° de Secundaria',
      '4° de Secundaria',
      '5° de Secundaria',
      '6° de Secundaria',
    ],
  },
] as const;

export const MISSION_VISION_VALUES = {
  mission:
    'Una institución educativa que brinda educación de calidad, referente en la educación ambiental, enseñanza del idioma inglés y formación por competencias, con una comunidad educativa de excelencia generadora de espacios de aprendizaje significativos e innovadores para contribuir al desarrollo de la sociedad.',
  vision:
    'Formar bachilleres hombres y mujeres de excelencia integral, con altos estándares de formación académica y proyección profesional para la vida, conscientes del cuidado ambiental, bilingües y con fuertes competencias en lenguaje, matemáticas y aplicación tecnológica.',
  values: [
    'Conciencia ambiental',
    'Compromiso con la excelencia',
    'Superación constante',
    'Competitividad',
    'Compromiso social',
  ] as const,
};

export const EDUCATIONAL_APPROACH_SUMMARY =
  'En el Colegio Fielding Bolivia adoptamos un enfoque educativo integral desde Nivel Inicial (1ra y 2da Sección) hasta Secundaria. Implementamos metodologías STEAM que fomentan el pensamiento crítico, la creatividad, el cuidado ambiental y la resolución de problemas reales.';

export const EDUCATIONAL_APPROACH: readonly EducationalPillar[] = [
  {
    id: 'abp',
    title: 'Aprendizaje Basado en Proyectos',
    description:
      'Los estudiantes conectan teoría y práctica mediante proyectos interdisciplinarios STEAM, ferias científicas y retos del mundo real.',
    icon: 'projects',
  },
  {
    id: 'habilidades-socioemocionales',
    title: 'Desarrollo de Habilidades Sociales y Emocionales',
    description:
      'Fomentamos empatía, liderazgo solidario, trabajo en equipo, autonomía y gestión emocional desde 1ra Sección de Inicial hasta 6° de Secundaria.',
    icon: 'social',
  },
  {
    id: 'innovacion-tecnologica',
    title: 'Innovación Tecnológica y Herramientas Digitales',
    description:
      'Integramos computación, robótica educativa y seguimiento escolar transparente mediante la plataforma Fielding App.',
    icon: 'tech',
  },
] as const;

export const EXTRACURRICULAR_CLUBS: readonly ExtracurricularClub[] = [
  {
    id: 'club-computacion',
    name: 'Club de Computación',
    category: 'Tecnología',
    description:
      'Desarrolla habilidades en programación, lógica digital y herramientas tecnológicas preparando a los estudiantes para el futuro.',
    icon: 'code',
  },
  {
    id: 'club-ingles',
    name: 'Club de Inglés',
    category: 'Idiomas MCER',
    description:
      'Refuerza la fluidez oral y las competencias lingüísticas con estándares internacionales del Marco Común Europeo (A1–C1).',
    icon: 'language',
  },
  {
    id: 'club-robotica',
    name: 'Club de Robótica',
    category: 'STEAM',
    description:
      'Potencia la creatividad, la electrónica y la resolución de problemas mediante prototipos y torneos como MSTRONIC 2026.',
    icon: 'robotics',
  },
  {
    id: 'brigada-ecologica',
    name: 'Brigada Ecológica',
    category: 'Sostenibilidad',
    description:
      'Promueve la conciencia ambiental, la reforestación, visitas al Biocentro CEFIR VERA y emprendimientos en Recicla Emprende.',
    icon: 'eco',
  },
  {
    id: 'deportes-cultura',
    name: 'Deportes, Oratoria y Arte',
    category: 'Formación Integral',
    description:
      'Teatro escolar en inglés (Fielding’s Oscar), exposiciones de arte, música de cámara, oratoria Final Speech y vida deportiva.',
    icon: 'sports',
  },
] as const;

export const ADMISSION_TRACKS_2027: readonly AdmissionTrack[] = [
  {
    id: 'regular',
    label: 'ALUMNO REGULAR (Continuidad 2027)',
    badge: 'Confirmación 2027',
    summary:
      'Estudiantes actualmente inscritos en el Colegio Fielding Bolivia que confirman su continuidad para la Gestión 2027.',
    steps: [
      {
        stepNumber: 1,
        title: 'Confirmación de Continuidad 2027',
        description:
          'Completa el Formulario Gestión 2027 en línea en la pestaña "Continuidad 2027" y envíalo directamente al WhatsApp administrativo (+591 72893007).',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Ratificación en Secretaría',
        description:
          'Presenta el formulario firmado o confirma presencialmente en Secretaría (Calle Arenales #210, Lun–Vie 8:00 a 13:00) para asegurar tu vacante 2027.',
        icon: 'payment',
      },
    ],
  },
  {
    id: 'nuevo',
    label: 'ALUMNO NUEVO',
    badge: '4 Pasos • Gestión 2027',
    summary:
      'Estudiantes que ingresan por primera vez a Nivel Inicial (1ra o 2da Sección), Nivel Primario o Nivel Secundario.',
    steps: [
      {
        stepNumber: 1,
        title: 'Preinscripción 2027 por WhatsApp',
        description:
          'Completa la pestaña "Preinscripción 2027" del Formulario Gestión 2027 con los datos del estudiante y envíala directo a Administración.',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Entrega de documentos',
        description: 'Presentar en Secretaría (Calle Arenales #210, Sucre) la documentación oficial:',
        documents: [
          'Libreta Original del curso anterior (para 2da Sección / Primaria / Secundaria)',
          'Certificado de Nacimiento original',
          'Fotocopia del CI del estudiante',
          'Fotocopia del CI de los padres o tutores',
          'Libreta de notas actualizada',
        ],
        icon: 'docs',
      },
      {
        stepNumber: 3,
        title: 'Reserva de cupo y mensualidad',
        description:
          'Completa el registro correspondiente presentando el comprobante en Administración.',
        icon: 'payment',
      },
      {
        stepNumber: 4,
        title: 'Entrevista familiar',
        description:
          'Reunión de bienvenida con los padres de familia junto a Dirección General y coordinación pedagógica.',
        icon: 'interview',
      },
    ],
  },
  {
    id: 'traslado',
    label: 'ALUMNO TRASLADO',
    badge: 'Transferencia RUDE',
    summary:
      'Estudiantes provenientes de otra unidad educativa que continúan su formación académica en Colegio Fielding Bolivia.',
    steps: [
      {
        stepNumber: 1,
        title: 'Solicitud de Preinscripción 2027',
        description:
          'Enviar el Formulario Gestión 2027 en modalidad "Preinscripción / Traslado" indicando el nivel y colegio de procedencia.',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Documentos de traslado',
        description: 'Entregar en Calle Arenales #210 la carpeta completa para validación de código RUDE:',
        documents: [
          'Libreta Original del curso anterior',
          'Certificado de Nacimiento original',
          'Fotocopia del CI del estudiante',
          'Fotocopia del CI de los padres o tutores',
          'Boletín y formulario de traslado',
        ],
        icon: 'docs',
      },
      {
        stepNumber: 3,
        title: 'Confirmación administrativa',
        description:
          'Registrar la reserva de plaza presentando el comprobante correspondiente en Secretaría.',
        icon: 'payment',
      },
      {
        stepNumber: 4,
        title: 'Entrevista y ubicación MCER',
        description:
          'Entrevista personal con padres y valoración diagnóstica amigable del nivel de inglés.',
        icon: 'interview',
      },
    ],
  },
] as const;

export const MEDIA_ASSETS: Record<string, MediaAssetRef> = {
  logoFull: {
    id: 'logo-full',
    src: './images/fielding-logo.svg',
    refPath: 'public/images/fielding-logo.svg',
    alt: 'Logotipo oficial del Colegio Fielding Bolivia',
    category: 'brand',
    aspectRatio: 'auto',
    origin: 'vector-svg',
  },
  logoEmblem: {
    id: 'logo-emblem',
    src: './images/fielding-icon.svg',
    refPath: 'public/images/fielding-icon.svg',
    alt: 'Escudo oficial del Colegio Fielding Bolivia',
    category: 'brand',
    aspectRatio: '1:1',
    origin: 'vector-svg',
  },

  /* Hero & Community Highlights — 100% Real Gestión 2026 Photographs */
  clausuraComunidad: {
    id: 'clausura-comunidad',
    src: './images/events-2026/acto-clausura-2026/acto-clausura-comunidad.jpg',
    refPath: 'public/images/events-2026/acto-clausura-2026/acto-clausura-comunidad.jpg',
    alt: 'Comunidad educativa del Colegio Fielding Bolivia reunida en el Acto de Clausura Gestión 2026 en Sucre',
    category: 'hero',
    aspectRatio: '16:9',
    origin: 'real-2026',
    objectPosition: 'center 26%',
  },
  desfileAbanderados: {
    id: 'desfile-abanderados',
    src: './images/events-2026/desfile-vi-aniversario/desfile-abanderados-sucre.jpg',
    refPath: 'public/images/events-2026/desfile-vi-aniversario/desfile-abanderados-sucre.jpg',
    alt: 'Estudiantes abanderados del Colegio Fielding Bolivia participando en el Desfile del VI Aniversario en Sucre',
    category: 'hero',
    aspectRatio: '16:9',
    origin: 'real-2026',
    objectPosition: 'center 30%',
  },
  feriaRoboticaPrototipos: {
    id: 'feria-robotica-prototipos',
    src: './images/events-2026/feria-robotica-2026/feria-robotica-prototipos.jpg',
    refPath: 'public/images/events-2026/feria-robotica-2026/feria-robotica-prototipos.jpg',
    alt: 'Estudiantes demostrando prototipos autónomos en la Feria de Robótica 2026 del Colegio Fielding Bolivia',
    category: 'hero',
    aspectRatio: '16:9',
    origin: 'real-2026',
    objectPosition: 'center 32%',
  },
  fieldingsOscarElenco: {
    id: 'fieldings-oscar-elenco',
    src: './images/events-2026/fieldings-oscar-2026/fieldings-oscar-elenco.jpg',
    refPath: 'public/images/events-2026/fieldings-oscar-2026/fieldings-oscar-elenco.jpg',
    alt: 'Elenco estudiantil sobre el escenario teatral durante la gala Fielding’s Oscar 2026 en Sucre',
    category: 'hero',
    aspectRatio: '4:3',
    origin: 'real-2026',
    objectPosition: 'center 35%',
  },

  /* Editorial Split & Pillar Cards */
  actoCentralReconocimiento: {
    id: 'acto-central-reconocimiento',
    src: './images/events-2026/acto-central-vi-aniversario/acto-central-reconocimiento.jpg',
    refPath: 'public/images/events-2026/acto-central-vi-aniversario/acto-central-reconocimiento.jpg',
    alt: 'Autoridades institucionales en el Acto Central del VI Aniversario del Colegio Fielding Bolivia',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 25%',
  },
  biocentroYotalaGrupo: {
    id: 'biocentro-yotala-grupo',
    src: './images/events-2026/biocentro-cefir-vera-2026/biocentro-yotala-grupo.jpg',
    refPath: 'public/images/events-2026/biocentro-cefir-vera-2026/biocentro-yotala-grupo.jpg',
    alt: 'Delegación del Colegio Fielding Bolivia en la visita al Biocentro Ecológico CEFIR VERA en Yotala',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 42%',
  },
  torneoMstronicProgramacion: {
    id: 'torneo-mstronic-programacion',
    src: './images/events-2026/torneo-mstronic-2026/torneo-mstronic-programacion.jpg',
    refPath: 'public/images/events-2026/torneo-mstronic-2026/torneo-mstronic-programacion.jpg',
    alt: 'Estudiantes calibrando robots y dispositivos en el Primer Torneo de Robótica MSTRONIC 2026',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 30%',
  },
  gobiernoEstudiantilPosesion: {
    id: 'gobierno-estudiantil-posesion',
    src: './images/events-2026/gobierno-estudiantil-2026/gobierno-estudiantil-posesion.jpg',
    refPath: 'public/images/events-2026/gobierno-estudiantil-2026/gobierno-estudiantil-posesion.jpg',
    alt: 'Acto de posesión del Gobierno Estudiantil Fielding 2026 en el patio institucional',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 38%',
  },
  olimpiadasFicamMedallistas: {
    id: 'olimpiadas-ficam-medallistas',
    src: './images/events-2026/olimpiadas-ficam-2026/olimpiadas-ficam-medallistas.jpg',
    refPath: 'public/images/events-2026/olimpiadas-ficam-2026/olimpiadas-ficam-medallistas.jpg',
    alt: 'Estudiantes del Colegio Fielding Bolivia reconocidos con diplomas y medallas en Olimpiadas Científicas FICAM 2026',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 24%',
  },
  clausuraOrquestaCuerdas: {
    id: 'clausura-orquesta-cuerdas',
    src: './images/events-2026/acto-clausura-2026/acto-clausura-orquesta-cuerdas.jpg',
    refPath: 'public/images/events-2026/acto-clausura-2026/acto-clausura-orquesta-cuerdas.jpg',
    alt: 'Estudiantes interpretando violonchelo y violín durante el Acto de Clausura Gestión 2026',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 25%',
  },

  /* 4 Educational Levels — Including Real Photos of Young Inicial Kids */
  nivelInicialPrimera: {
    id: 'nivel-inicial-primera',
    src: './images/events-2026/feria-lenguaje-2026/feria-lenguaje-inicial-oratoria.jpg',
    refPath: 'public/images/events-2026/feria-lenguaje-2026/feria-lenguaje-inicial-oratoria.jpg',
    alt: 'Niñas pequeñas participando en expresión oral y juego creativo de Nivel Inicial 1ra Sección en Colegio Fielding Bolivia',
    category: 'levels',
    aspectRatio: '4:3',
    origin: 'real-2026',
    objectPosition: 'center 24%',
  },
  nivelInicialSegunda: {
    id: 'nivel-inicial-segunda',
    src: './images/events-2026/acto-clausura-2026/acto-clausura-inicial-retratado.jpg',
    refPath: 'public/images/events-2026/acto-clausura-2026/acto-clausura-inicial-retratado.jpg',
    alt: 'Estudiante de Nivel Inicial 2da Sección con uniforme oficial en acto institucional del Colegio Fielding Bolivia',
    category: 'levels',
    aspectRatio: '4:3',
    origin: 'real-2026',
    objectPosition: 'center 22%',
  },
  nivelPrimarioFoto: {
    id: 'nivel-primario-foto',
    src: './images/events-2026/feria-matematica-2026/feria-matematica-math-kart.jpg',
    refPath: 'public/images/events-2026/feria-matematica-2026/feria-matematica-math-kart.jpg',
    alt: 'Estudiantes de Nivel Primario presentando el proyecto STEAM Math Kart en la Feria Matemática Fielding 2026',
    category: 'levels',
    aspectRatio: '4:3',
    origin: 'real-2026',
    objectPosition: 'center 30%',
  },
  nivelSecundarioFoto: {
    id: 'nivel-secundario-foto',
    src: './images/events-2026/olimpiadas-ficam-2026/olimpiadas-ficam-medallistas.jpg',
    refPath: 'public/images/events-2026/olimpiadas-ficam-2026/olimpiadas-ficam-medallistas.jpg',
    alt: 'Estudiantes de Nivel Secundario reconocidos en las Olimpiadas Científicas FICAM 2026',
    category: 'levels',
    aspectRatio: '4:3',
    origin: 'real-2026',
    objectPosition: 'center 24%',
  },

  /* Real 2026 Event Photos for Institutional Carousel, News & Guide */
  desfileEstandarteSucre: {
    id: 'desfile-estandarte-sucre',
    src: './images/events-2026/desfile-vi-aniversario/desfile-estandarte-sucre.jpg',
    refPath: 'public/images/events-2026/desfile-vi-aniversario/desfile-estandarte-sucre.jpg',
    alt: 'Estudiantes del Colegio Fielding Bolivia portando el estandarte institucional en el desfile cívico de Sucre',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 32%',
  },
  desfileBandaInfantil: {
    id: 'desfile-banda-infantil',
    src: './images/events-2026/desfile-vi-aniversario/desfile-banda-tricolor-infantil.jpg',
    refPath: 'public/images/events-2026/desfile-vi-aniversario/desfile-banda-tricolor-infantil.jpg',
    alt: 'Estudiante abanderado infantil marchando en el Desfile del VI Aniversario del Colegio Fielding Bolivia',
    category: 'guides',
    aspectRatio: '3:4',
    origin: 'real-2026',
    objectPosition: 'center 22%',
  },
  torneoMstronicDelegacion: {
    id: 'torneo-mstronic-delegacion',
    src: './images/events-2026/torneo-mstronic-2026/torneo-mstronic-delegacion.jpg',
    refPath: 'public/images/events-2026/torneo-mstronic-2026/torneo-mstronic-delegacion.jpg',
    alt: 'Delegación completa de robótica del Colegio Fielding Bolivia en el Primer Torneo de Robótica MSTRONIC 2026',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 30%',
  },
  reciclaEmprendeStands: {
    id: 'recicla-emprende-stands',
    src: './images/events-2026/recicla-emprende-2026/recicla-emprende-stands.jpg',
    refPath: 'public/images/events-2026/recicla-emprende-2026/recicla-emprende-stands.jpg',
    alt: 'Autoridades y estudiantes en la jornada institucional ambiental Recicla Emprende 2026',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 26%',
  },
  fieldingsOscarEscenario: {
    id: 'fieldings-oscar-escenario',
    src: './images/events-2026/fieldings-oscar-2026/fieldings-oscar-escenario.jpg',
    refPath: 'public/images/events-2026/fieldings-oscar-2026/fieldings-oscar-escenario.jpg',
    alt: 'Presentación escénica y dramatización en inglés durante Fielding’s Oscar 2026',
    category: 'news',
    aspectRatio: '4:3',
    origin: 'real-2026',
    objectPosition: 'center 25%',
  },
  feriaLenguajePequenosLectores: {
    id: 'feria-lenguaje-pequenos-lectores',
    src: './images/events-2026/feria-lenguaje-2026/feria-lenguaje-pequenos-lectores.jpg',
    refPath: 'public/images/events-2026/feria-lenguaje-2026/feria-lenguaje-pequenos-lectores.jpg',
    alt: 'Estudiante exponiendo con micrófono en la Feria de Lenguaje Pequeños Lectores, Grandes Saberes 2026',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 24%',
  },
  feriaLenguajeMedalla: {
    id: 'feria-lenguaje-medalla',
    src: './images/events-2026/feria-lenguaje-2026/feria-lenguaje-inicial-medalla.jpg',
    refPath: 'public/images/events-2026/feria-lenguaje-2026/feria-lenguaje-inicial-medalla.jpg',
    alt: 'Docente entregando medalla de reconocimiento a niña lectora en la Feria de Lenguaje Fielding 2026',
    category: 'guides',
    aspectRatio: '3:4',
    origin: 'real-2026',
    objectPosition: 'center 22%',
  },
  exposicionArteCaballetes: {
    id: 'exposicion-arte-caballetes',
    src: './images/events-2026/exposicion-arte-2026/exposicion-arte-caballetes.jpg',
    refPath: 'public/images/events-2026/exposicion-arte-2026/exposicion-arte-caballetes.jpg',
    alt: 'Obras pictóricas sobre caballetes exhibidas en la Exposición de Arte 2026 del Colegio Fielding Bolivia',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 45%',
  },
  feriaGastronomicaDanza: {
    id: 'feria-gastronomica-danza',
    src: './images/events-2026/feria-gastronomica-2026/feria-gastronomica-danza-cultural.jpg',
    refPath: 'public/images/events-2026/feria-gastronomica-2026/feria-gastronomica-danza-cultural.jpg',
    alt: 'Presentación cultural y gastronómica en patio colonial durante la Feria Gastronómica Secundaria Fielding 2026',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 32%',
  },
  reforestacionBrigada: {
    id: 'reforestacion-brigada',
    src: './images/events-2026/reforestacion-2026/reforestacion-brigada-ambiental.jpg',
    refPath: 'public/images/events-2026/reforestacion-2026/reforestacion-brigada-ambiental.jpg',
    alt: 'Estudiantes de la Brigada Ambiental plantando árboles en la jornada Reforestación Fielding 2026',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 25%',
  },
  diaDelLibroPatio: {
    id: 'dia-del-libro-patio',
    src: './images/events-2026/dia-del-libro-2026/dia-del-libro-patio-lectura.jpg',
    refPath: 'public/images/events-2026/dia-del-libro-2026/dia-del-libro-patio-lectura.jpg',
    alt: 'Estudiantes reunidos con libros y afiches literarios en el Día del Libro Fielding 2026',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 32%',
  },
  finalSpeechOratoria: {
    id: 'final-speech-oratoria',
    src: './images/events-2026/final-speech-2026/final-speech-oratoria-ingles.jpg',
    refPath: 'public/images/events-2026/final-speech-2026/final-speech-oratoria-ingles.jpg',
    alt: 'Estudiante exponiendo en inglés durante el encuentro Final Speech Fielding 2026',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'real-2026',
    objectPosition: 'center 24%',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    indexNumber: 1,
    eyebrow: 'UNIDAD EDUCATIVA EN SUCRE, BOLIVIA • INICIAL (1RA Y 2DA SECCIÓN), PRIMARIA Y SECUNDARIA',
    title: 'COLEGIO FIELDING BOLIVIA',
    motto: 'Una Educación para la Vida',
    subtitle:
      'Formación integral desde Nivel Inicial (1ra y 2da Sección) hasta Secundaria con enfoque STEAM, conciencia ambiental e inglés MCER.',
    ctaLabel: 'CONTÁCTANOS',
    ctaAction: 'whatsapp',
    media: MEDIA_ASSETS.clausuraComunidad,
  },
  {
    id: 'slide-2',
    indexNumber: 2,
    eyebrow: 'COLEGIO FIELDING BOLIVIA • CALLE ARENALES #210, SUCRE',
    title: '6 AÑOS FORMANDO PARA LA VIDA',
    subtitle:
      'Identidad institucional, cultura cívica y acompañamiento cercano junto a nuestras familias en el corazón de Sucre.',
    ctaLabel: 'VIDA INSTITUCIONAL',
    ctaAction: 'life',
    media: MEDIA_ASSETS.desfileAbanderados,
  },
  {
    id: 'slide-3',
    indexNumber: 3,
    eyebrow: 'METODOLOGÍA STEAM, ROBÓTICA Y OLIMPIADAS FICAM 2026',
    title: 'INNOVACIÓN Y ROBÓTICA',
    subtitle:
      'Feria de Robótica 2026, Torneo MSTRONIC y Olimpiadas Científicas FICAM potenciando el talento científico de nuestros estudiantes.',
    ctaLabel: 'VER EVENTOS 2026',
    ctaAction: 'news',
    media: MEDIA_ASSETS.feriaRoboticaPrototipos,
  },
  {
    id: 'slide-4',
    indexNumber: 4,
    eyebrow: 'CONTINUIDAD Y PREINSCRIPCIÓN • GESTIÓN 2027',
    title: 'ADMISIONES GESTIÓN 2027',
    subtitle:
      'Confirma la continuidad o solicita preinscripción para Inicial (1ra y 2da Sección), Primaria y Secundaria en minutos.',
    ctaLabel: 'FORMULARIO 2027',
    ctaAction: 'admissions',
    media: MEDIA_ASSETS.fieldingsOscarElenco,
  },
];

export const PILLAR_CARDS: PillarCard[] = [
  {
    id: 'pillar-nosotros',
    category: 'NOSOTROS',
    leadText: 'Una Historia de',
    featuredTitle: 'EXCELENCIA',
    description: 'Misión, visión, valores ambientales y seis años formando líderes en Sucre.',
    targetSectionId: 'sobre-nosotros',
    actionType: 'scroll',
    media: MEDIA_ASSETS.actoCentralReconocimiento,
  },
  {
    id: 'pillar-academica',
    category: 'PROPUESTA ACADÉMICA',
    leadText: 'Cuatro Etapas y',
    featuredTitle: 'NIVELES 2027',
    description: 'Nivel Inicial (1ra y 2da Sección), Primaria, Secundaria, enfoque STEAM e Inglés MCER.',
    targetSectionId: 'niveles-educativos',
    actionType: 'scroll',
    media: MEDIA_ASSETS.nivelInicialPrimera,
  },
  {
    id: 'pillar-admisiones',
    category: 'ADMISIONES 2027',
    leadText: 'Formulario Online',
    featuredTitle: 'GESTIÓN 2027',
    description: 'Continuidad y Preinscripción 2027 con envío directo al WhatsApp administrativo.',
    targetSectionId: 'formulario-gestion-2027',
    actionType: 'scroll',
    media: MEDIA_ASSETS.gobiernoEstudiantilPosesion,
  },
  {
    id: 'pillar-noticias',
    category: 'GESTIÓN 2026',
    leadText: 'Comunidad en',
    featuredTitle: 'EVENTOS',
    description: 'VI Aniversario, FICAM 2026, Robótica MSTRONIC, Recicla Emprende y Fielding’s Oscar.',
    targetSectionId: 'noticias-eventos',
    actionType: 'scroll',
    media: MEDIA_ASSETS.olimpiadasFicamMedallistas,
  },
];

export const ACADEMIC_LEVELS: readonly AcademicLevel[] = [
  {
    id: 'inicial-1',
    order: '01',
    stageLabel: 'ETAPA INICIAL • PRIMERA INFANCIA',
    title: 'Nivel Inicial — 1ra Sección',
    subtitle: 'Estimulación y Descubrimiento',
    description:
      'Estimulación temprana, juego creativo, iniciación bilingüe y desarrollo socioemocional en un ambiente seguro y afectivo.',
    highlights: [
      'Estimulación temprana y psicomotricidad',
      'Juego creativo e iniciación bilingüe en inglés',
      'Acompañamiento cercano y desarrollo socioemocional',
    ],
    media: MEDIA_ASSETS.nivelInicialPrimera,
  },
  {
    id: 'inicial-2',
    order: '02',
    stageLabel: 'ETAPA INICIAL • TRANSICIÓN ESCOLAR',
    title: 'Nivel Inicial — 2da Sección',
    subtitle: 'Aprestamiento y Autonomía',
    description:
      'Aprestamiento integral, lectoescritura inicial, pensamiento lógico, inglés lúdico y autonomía para una transición feliz a Primaria.',
    highlights: [
      'Lectoescritura inicial y pensamiento lógico',
      'Inglés lúdico integrado en rutinas diarias',
      'Hábitos de convivencia, autonomía y creatividad',
    ],
    media: MEDIA_ASSETS.nivelInicialSegunda,
  },
  {
    id: 'primaria',
    order: '03',
    stageLabel: 'EDUCACIÓN REGULAR • 6 GRADOS',
    title: 'Nivel Primario',
    subtitle: 'Primaria Comunitaria Vocacional · 1° a 6° de Primaria',
    description:
      'Aprendizaje Basado en Proyectos (STEAM), ferias de matemáticas y lenguaje, robótica educativa y conciencia ambiental.',
    highlights: [
      'Currículo oficial SEP / SIGED enriquecido con STEAM',
      'Ferias de Lenguaje, Matemáticas y Recicla Emprende',
      'Seguimiento 4D transparente en Fielding App',
    ],
    media: MEDIA_ASSETS.nivelPrimarioFoto,
  },
  {
    id: 'secundaria',
    order: '04',
    stageLabel: 'FORMACIÓN BACHILLER • 6 GRADOS',
    title: 'Nivel Secundario',
    subtitle: 'Secundaria Comunitaria Productiva · 1° a 6° de Secundaria y formación bilingüe MCER A1–C1',
    description:
      'Preparación preuniversitaria, Olimpiadas Científicas FICAM, robótica competitiva, oratoria Final Speech e inglés por niveles MCER.',
    highlights: [
      'Inglés progresivo por niveles MCER (A1 a C1)',
      'Olimpiadas FICAM, Torneo MSTRONIC y Gobierno Estudiantil',
      'Proyecto de vida y liderazgo ético para la sociedad',
    ],
    media: MEDIA_ASSETS.nivelSecundarioFoto,
  },
] as const;

export const INSTITUTIONAL_CAROUSEL_SLIDES: InstitutionalCarouselSlide[] = [
  {
    id: 'life-1',
    eventLabel: 'Acto Central VI Aniversario',
    category: 'INSTITUCIONAL • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Celebración del VI Aniversario Fielding',
    caption:
      'Seis años consolidando en Sucre una comunidad educativa comprometida con la excelencia académica, el respeto y el cuidado ambiental.',
    media: MEDIA_ASSETS.actoCentralReconocimiento,
  },
  {
    id: 'life-2',
    eventLabel: 'Desfile VI Aniversario',
    category: 'CULTURA CÍVICA • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Orgullo Fielding en las calles de Sucre',
    caption:
      'Abanderados, bandas escolares y estudiantes de todos los niveles desfilaron con gallardía celebrando nuestro sexto aniversario institucional.',
    media: MEDIA_ASSETS.desfileAbanderados,
  },
  {
    id: 'life-3',
    eventLabel: 'Feria de Robótica 2026',
    category: 'STEAM & TECNOLOGÍA • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Innovación y prototipos en acción',
    caption:
      'Estudiantes diseñan, ensamblan y programan sistemas robóticos aplicando electrónica, lógica y trabajo en equipo.',
    media: MEDIA_ASSETS.feriaRoboticaPrototipos,
  },
  {
    id: 'life-4',
    eventLabel: 'Primer Torneo MSTRONIC 2026',
    category: 'ROBÓTICA COMPETITIVA • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Talento Fielding en torneos intercolegiales',
    caption:
      'Nuestra delegación demostró destreza técnica y espíritu colaborativo frente a equipos de todo Chuquisaca.',
    media: MEDIA_ASSETS.torneoMstronicDelegacion,
  },
  {
    id: 'life-5',
    eventLabel: 'Olimpiadas Científicas FICAM 2026',
    category: 'EXCELENCIA CIENTÍFICA • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Medallas y diplomas en ciencias exactas',
    caption:
      'Jóvenes representantes de Secundaria fueron premiados por su alto desempeño en matemáticas, física y razonamiento científico.',
    media: MEDIA_ASSETS.olimpiadasFicamMedallistas,
  },
  {
    id: 'life-6',
    eventLabel: 'Fielding’s Oscar 2026',
    category: 'ARTE E INGLÉS • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Expresión teatral y dominio bilingüe en escena',
    caption:
      'La gala Fielding’s Oscar 2026 reunió artes escénicas, vestuario y comunicación fluida en inglés frente a toda la familia escolar.',
    media: MEDIA_ASSETS.fieldingsOscarElenco,
  },
  {
    id: 'life-7',
    eventLabel: 'Feria de Lenguaje • Pequeños Lectores',
    category: 'INICIAL Y PRIMARIA • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Pequeños Lectores, Grandes Saberes',
    caption:
      'Los más pequeños comparten cuentos, lecturas creativas y expresión oral con entusiasmo y seguridad.',
    media: MEDIA_ASSETS.feriaLenguajePequenosLectores,
  },
  {
    id: 'life-8',
    eventLabel: 'Exposición de Arte 2026',
    category: 'ARTES PLÁSTICAS • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Creatividad, color y sensibilidad artística',
    caption:
      'Muestra anual de pintura sobre caballete, cerámica y técnicas mixtas elaboradas durante todo el año escolar.',
    media: MEDIA_ASSETS.exposicionArteCaballetes,
  },
  {
    id: 'life-9',
    eventLabel: 'Visita Biocentro Ecológico CEFIR VERA',
    category: 'ECOLOGÍA Y ENTORNO • 2026',
    dateLabel: 'Yotala • 2026',
    title: 'Aprendizaje vivencial en contacto con la naturaleza',
    caption:
      'La salida ecológica al Biocentro CEFIR VERA en Yotala fortaleció nuestro compromiso con la biodiversidad y sostenibilidad.',
    media: MEDIA_ASSETS.biocentroYotalaGrupo,
  },
  {
    id: 'life-10',
    eventLabel: 'Acto Clausura Gestión 2026',
    category: 'COMUNIDAD • 2026',
    dateLabel: 'Diciembre 2026',
    title: 'Cierre de Gestión junto a nuestras familias',
    caption:
      'Música de cámara, reconocimientos y gratitud compartida rumbo a una nueva etapa en la Gestión 2027.',
    media: MEDIA_ASSETS.clausuraOrquestaCuerdas,
  },
];

export const NEWS_EVENTS: NewsEventItem[] = [
  {
    id: 'vi-aniversario-fielding-2026',
    kind: 'EVENTO',
    month: 'OCTUBRE',
    day: '18',
    year: '2026',
    title: 'ACTO CENTRAL Y DESFILE VI ANIVERSARIO',
    excerpt:
      'Celebramos seis años de historia educativa en Sucre con misa de acción de gracias, acto central y desfile institucional.',
    fullStory: [
      'El Colegio Fielding Bolivia conmemoró su Sexto Aniversario (2020–2026) reuniendo a estudiantes desde Nivel Inicial hasta 6° de Secundaria, docentes y padres de familia en una emotiva semana de celebración.',
      'Durante el Acto Central se entregaron reconocimientos a estudiantes y educadores destacados, culminando con el tradicional Desfile VI Aniversario por las calles de Sucre.',
      'Cada año reafirmamos nuestro lema institucional: "¡Fielding, una educación para la vida!".',
    ],
    location: 'Colegio Fielding Bolivia • Calle Arenales #210, Sucre',
    highlights: [
      'Acto Central, Misa y Desfile oficial en Sucre',
      'Participación de Inicial, Primaria y Secundaria',
      'Seis años formando con valores ambientales e inglés MCER',
    ],
    media: MEDIA_ASSETS.actoCentralReconocimiento,
  },
  {
    id: 'olimpiadas-ficam-2026',
    kind: 'NOTICIA',
    month: 'NOVIEMBRE',
    day: '13',
    year: '2026',
    title: 'OLIMPIADAS CIENTÍFICAS FICAM 2026',
    excerpt:
      'Nuestra delegación obtuvo medallas y diplomas de honor destacando en ciencias exactas y resolución analítica.',
    fullStory: [
      'Estudiantes de nivel Secundaria representaron con excelencia al Colegio Fielding Bolivia en las Olimpiadas Científicas FICAM 2026, obteniendo reconocimientos en Matemáticas, Física y Pensamiento Científico.',
      'Acompañados por el equipo docente titular, los olímpicos demostraron disciplina de estudio, rigor metodológico y pasión por la investigación.',
    ],
    location: 'Auditorio Científico • Sucre, Bolivia',
    highlights: [
      'Medallas y certificados de honor FICAM 2026',
      'Preparación continua con mentoría docente STEAM',
      'Orgullo académico de Nivel Secundario',
    ],
    media: MEDIA_ASSETS.olimpiadasFicamMedallistas,
  },
  {
    id: 'robotica-2026-mstronic',
    kind: 'EVENTO',
    month: 'OCTUBRE',
    day: '25',
    year: '2026',
    title: 'FERIA DE ROBÓTICA 2026 & TORNEO MSTRONIC',
    excerpt:
      'Estudiantes presentaron prototipos electrónicos en nuestra feria anual y brillaron en el Primer Torneo de Robótica MSTRONIC 2026.',
    fullStory: [
      'La Feria de Robótica 2026 Fielding y la participación en el Primer Torneo de Robótica MSTRONIC 2026 consolidaron el protagonismo de nuestro Club de Robótica en Chuquisaca.',
      'Con robots seguidores de línea, vehículos autónomos y programación de microcontroladores, los equipos demostraron creatividad y trabajo colaborativo en pruebas en vivo.',
    ],
    location: 'Campus Fielding (Calle Arenales #210) & Sede MSTRONIC, Sucre',
    highlights: [
      'Exposición de proyectos autónomos en Feria de Robótica 2026',
      'Delegación oficial en Primer Torneo MSTRONIC 2026',
      'Integración de electrónica, programación y física aplicada',
    ],
    media: MEDIA_ASSETS.feriaRoboticaPrototipos,
  },
  {
    id: 'recicla-emprende-2026',
    kind: 'EVENTO',
    month: 'JUNIO',
    day: '24',
    year: '2026',
    title: 'RECICLA EMPRENDE 2026',
    excerpt:
      'Innovación, conciencia ambiental y espíritu emprendedor en nuestra feria institucional de economía circular.',
    fullStory: [
      'Reciclo / Recicla Emprende 2026 volvió a reunir a estudiantes, docentes y familias en torno al diseño de productos útiles elaborados con materiales recuperados.',
      'La actividad fortaleció nuestra visión ambiental y demostró que el cuidado del planeta puede transformarse en creatividad emprendedora con impacto comunitario.',
    ],
    location: 'Colegio Fielding Bolivia • Calle Arenales #210, Sucre',
    highlights: [
      'Proyectos de reutilización creativa y emprendimiento',
      'Participación de toda la comunidad educativa',
      'Cultura ambiental activa en el currículo STEAM',
    ],
    media: MEDIA_ASSETS.reciclaEmprendeStands,
  },
  {
    id: 'fieldings-oscar-2026',
    kind: 'EVENTO',
    month: 'NOVIEMBRE',
    day: '18',
    year: '2026',
    title: 'FIELDING’S OSCAR 2026',
    excerpt:
      'Gala artística, teatro en inglés y producción escénica donde el talento y la fluidez bilingüe tomaron el escenario.',
    fullStory: [
      'La esperada edición 2026 de Fielding’s Oscar transformó el escenario teatral en una verdadera fiesta de cine, actuación y expresión en idioma inglés.',
      'Estudiantes escribieron guiones, ensayaron coreografías y defendieron personajes con pronunciación segura, consolidando la confianza comunicativa del programa MCER.',
    ],
    location: 'Teatro Cultural • Sucre, Bolivia',
    highlights: [
      'Obras teatrales y premiación artística 2026',
      'Práctica real del idioma inglés en escenario',
      'Trabajo colaborativo de artes y música',
    ],
    media: MEDIA_ASSETS.fieldingsOscarEscenario,
  },
  {
    id: 'feria-lenguaje-pequenos-lectores-2026',
    kind: 'EVENTO',
    month: 'SEPTIEMBRE',
    day: '19',
    year: '2026',
    title: 'FERIA DE LENGUAJE: PEQUEÑOS LECTORES, GRANDES SABERES',
    excerpt:
      'Nuestros niños de Inicial y Primaria cautivaron con narración de cuentos, declamación y lectoescritura creativa.',
    fullStory: [
      'Bajo el lema "Pequeños Lectores, Grandes Saberes", niñas y niños de Nivel Inicial y primeros grados de Primaria compartieron narraciones orales, afiches y lecturas comentadas.',
      'Estas experiencias fortalecen desde temprana edad el amor por los libros, el vocabulario expresivo y la seguridad al hablar frente al público.',
    ],
    location: 'Patio Infantil • Calle Arenales #210, Sucre',
    highlights: [
      'Participación destacada de Nivel Inicial y Primaria',
      'Fomento de lectura comprensiva y expresión oral',
      'Medallas de estímulo a cada pequeño lector',
    ],
    media: MEDIA_ASSETS.feriaLenguajePequenosLectores,
  },
  {
    id: 'visita-biocentro-cefir-vera-2026',
    kind: 'EVENTO',
    month: 'AGOSTO',
    day: '28',
    year: '2026',
    title: 'VISITA BIOCENTRO ECOLÓGICO CEFIR VERA - YOTALA',
    excerpt:
      'Jornada educativa al aire libre en Yotala para explorar ecosistemas, producción sostenible y respeto por los seres vivos.',
    fullStory: [
      'La comunidad estudiantil del Colegio Fielding Bolivia disfrutó de una enriquecedora salida pedagógica al Biocentro Ecológico CEFIR VERA en Yotala.',
      'Nuestros estudiantes interactuaron con espacios agroecológicos y animales de granja, conectando los contenidos de Ciencias Naturales con la práctica ambiental vivencial.',
    ],
    location: 'Biocentro Ecológico CEFIR VERA • Yotala, Chuquisaca',
    highlights: [
      'Educación ambiental vivencial fuera del aula',
      'Contacto respetuoso con flora, fauna y agroecología',
      'Convivencia escolar en naturaleza',
    ],
    media: MEDIA_ASSETS.biocentroYotalaGrupo,
  },
  {
    id: 'exposicion-de-arte-2026',
    kind: 'EVENTO',
    month: 'OCTUBRE',
    day: '09',
    year: '2026',
    title: 'EXPOSICIÓN DE ARTE 2026',
    excerpt:
      'Pintura sobre caballete, cerámica y expresión plástica exhibidas por nuestros jóvenes artistas Fielding.',
    fullStory: [
      'La Exposición de Arte 2026 reunió decenas de lienzos, acuarelas y piezas artesanales creadas por estudiantes de nuestros distintos niveles educativos.',
      'Cada obra reflejó observación estética, sensibilidad cultural y dominio técnico cultivado en los talleres artísticos del colegio.',
    ],
    location: 'Salón de Exposiciones • Calle Arenales #210, Sucre',
    highlights: [
      'Más de 50 obras en caballetes y cerámica',
      'Desarrollo de sensibilidad estética y creatividad',
      'Muestra abierta a padres y familiares',
    ],
    media: MEDIA_ASSETS.exposicionArteCaballetes,
  },
  {
    id: 'feria-gastronomica-secundaria-2026',
    kind: 'EVENTO',
    month: 'OCTUBRE',
    day: '30',
    year: '2026',
    title: 'FERIA GASTRONÓMICA SECUNDARIA FIELDING 2026',
    excerpt:
      'Estudiantes de Secundaria compartieron culturas internacionales, danzas y gastronomía expositiva en inglés.',
    fullStory: [
      'La Feria Gastronómica y Cultural de Secundaria celebró la diversidad cultural del mundo mediante stands temáticos, vestimentas típicas, danzas y presentaciones bilingües.',
      'Las exposiciones en inglés consolidaron la aplicación práctica de nuestro programa transversal MCER (A1–C1).',
    ],
    location: 'Patio Cultural • Sucre, Bolivia',
    highlights: [
      'Presentaciones culturales y gastronómicas bilingües',
      'Danzas típicas internacionales en vivo',
      'Evaluación por estándares MCER',
    ],
    media: MEDIA_ASSETS.feriaGastronomicaDanza,
  },
  {
    id: 'reforestacion-fielding-2026',
    kind: 'NOTICIA',
    month: 'SEPTIEMBRE',
    day: '12',
    year: '2026',
    title: 'REFORESTACIÓN FIELDING 2026',
    excerpt:
      'Nuestra Brigada Ambiental encabezó la plantación comunitaria de nuevos árboles reafirmando el sello ecológico escolar.',
    fullStory: [
      'Con pala en mano y entusiasmo solidario, estudiantes y docentes de la Brigada Ambiental protagonizaron la jornada Reforestación Fielding 2026.',
      'Cada plantín sembrado simboliza nuestro compromiso concreto con el futuro verde de Sucre y la formación de ciudadanos ecológicamente responsables.',
    ],
    location: 'Áreas Verdes • Sucre, Chuquisaca',
    highlights: [
      'Acción directa de la Brigada Ambiental Fielding',
      'Cultura ecológica y cuidado de áreas verdes',
      'Participación activa de estudiantes y familias',
    ],
    media: MEDIA_ASSETS.reforestacionBrigada,
  },
  {
    id: 'feria-matematica-2026',
    kind: 'EVENTO',
    month: 'AGOSTO',
    day: '14',
    year: '2026',
    title: 'FERIA MATEMÁTICA FIELDING 2026',
    excerpt:
      'Juegos lógicos, Math Kart y geometría aplicada acercaron el razonamiento matemático de forma lúdica a toda la comunidad.',
    fullStory: [
      'Mediante dinámicas como Math Kart y desafíos geométricos inspirados en entornos digitales, nuestros estudiantes demostraron que las matemáticas se aprenden creando y jugando.',
      'Padres e invitados recorrieron cada módulo resolviendo acertijos lógicos guiados por los propios alumnos.',
    ],
    location: 'Campus Fielding • Calle Arenales #210, Sucre',
    highlights: [
      'Aprendizaje Basado en Proyectos matemáticos',
      'Juegos lógicos, geometría y cálculo mental',
      'Seguridad expositiva desde Primaria',
    ],
    media: MEDIA_ASSETS.nivelPrimarioFoto,
  },
  {
    id: 'acto-clausura-final-speech-2026',
    kind: 'NOTICIA',
    month: 'DICIEMBRE',
    day: '04',
    year: '2026',
    title: 'ACTO DE CLAUSURA GESTIÓN 2026 & FINAL SPEECH',
    excerpt:
      'Cerramos un año extraordinario con discursos en inglés, música de cuerdas y reconocimientos rumbo a la Gestión 2027.',
    fullStory: [
      'Con un emotivo Acto de Clausura Gestión 2026 y las presentaciones de oratoria bilingüe Final Speech, despedimos un año escolar lleno de logros científicos, artísticos y humanos.',
      'Agradecemos a cada familia por su confianza y abrimos oficialmente las puertas de la Gestión 2027 en Nivel Inicial (1ra y 2da Sección), Primaria y Secundaria.',
    ],
    location: 'Colegio Fielding Bolivia • Calle Arenales #210, Sucre',
    highlights: [
      'Discursos bilingües de cierre Final Speech 2026',
      'Ensamble de cuerdas y cuadros de honor',
      'Apertura oficial de Continuidad y Preinscripciones 2027',
    ],
    media: MEDIA_ASSETS.clausuraOrquestaCuerdas,
  },
];

export const DOWNLOADABLE_GUIDE: DownloadableGuide = {
  id: 'guia-familias-2027',
  eyebrow: 'DESCARGA GRATUITA',
  titleStart: 'Cómo elegir el colegio',
  titleAccent: 'ideal',
  titleEnd: 'para tus hijos',
  lead: 'Aspectos clave que toda familia debe considerar al proyectar su futuro educativo:',
  bulletPoints: [
    'Oferta completa en Inicial (1ra y 2da Sección), Primaria y Secundaria',
    'Enfoque STEAM, conciencia ambiental e inglés transversal MCER (A1–C1)',
    'Seguimiento escolar transparente en tiempo real con Fielding App',
    'Atención cercana en Calle Arenales #210, Sucre (+591 72893007)',
  ],
  ctaLabel: 'DESCARGAR PDF',
  fileUrl: './docs/guia-familias-colegio-fielding-2027.pdf',
  fileName: 'Guia-Familias-Colegio-Fielding-Bolivia-2027.pdf',
  fileMeta: 'PDF • Guía Institucional 2027',
  bookletTitle: 'Cómo elegir el colegio ideal para tus hijos',
  bookletMotto: 'Una Educación para la Vida',
  coverMedia: MEDIA_ASSETS.feriaLenguajeMedalla,
};

export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'nosotros',
    label: 'Nosotros',
    subHeading: 'NOSOTROS',
    items: [
      {
        id: 'resumen',
        label: 'Resumen Institucional',
        description: 'Nuestra comunidad de formación, aprendizaje y vida en Sucre.',
        href: '#sobre-nosotros',
        action: 'scroll',
      },
      {
        id: 'niveles-nav-1',
        label: 'Niveles: Inicial (1ra y 2da Sección), Primaria y Secundaria',
        description: 'Cuatro etapas continuas de crecimiento y excelencia.',
        href: '#niveles-educativos',
        action: 'scroll',
      },
      {
        id: 'mision-vision-valores',
        label: 'Misión, Visión y Valores',
        description: 'Conciencia ambiental, excelencia, superación y compromiso social.',
        href: '#enfoque-educativo',
        action: 'scroll',
      },
      {
        id: 'vida-institucional-nav',
        label: 'Vida Institucional · Galería 2026',
        description: 'Carrusel fotográfico real de eventos y logros de la gestión 2026.',
        href: '#vida-institucional',
        action: 'scroll',
      },
    ],
  },
  {
    id: 'propuesta-academica',
    label: 'Propuesta Académica',
    subHeading: 'PROPUESTA ACADÉMICA',
    items: [
      {
        id: 'niveles',
        label: 'Niveles Inicial (1ra/2da Sección), Primario y Secundario',
        description: 'Trayectoria completa desde primera infancia hasta bachillerato bilingüe.',
        href: '#niveles-educativos',
        action: 'scroll',
      },
      {
        id: 'enfoque-steam',
        label: 'Enfoque Educativo STEAM',
        description: 'Aprendizaje Basado en Proyectos, habilidades socioemocionales y tecnología.',
        href: '#enfoque-educativo',
        action: 'scroll',
      },
      {
        id: 'clubes-nav',
        label: 'Clubes y Actividades Extracurriculares',
        description: 'Computación, Inglés MCER, Robótica, Brigada Ecológica y Arte.',
        href: '#enfoque-educativo',
        action: 'scroll',
      },
      {
        id: 'fielding-app-nav',
        label: 'Fielding App • Seguimiento 4D',
        description: 'Boletines, agenda escolar y comunicación docente en tiempo real.',
        href: '#portal',
        action: 'portal',
      },
    ],
  },
  {
    id: 'admisiones',
    label: 'Admisiones',
    subHeading: 'ADMISIONES GESTIÓN 2027',
    items: [
      {
        id: 'formulario-2027-nav',
        label: 'Formulario Gestión 2027 (Continuidad y Preinscripción)',
        description: 'Envío directo al WhatsApp administrativo (+591 72893007).',
        href: '#formulario-gestion-2027',
        action: 'scroll',
      },
      {
        id: 'requisitos-nav',
        label: 'Requisitos de Admisión 2027',
        description: 'Pasos claros para Alumno Regular, Nuevo y Traslado.',
        href: '#requisitos-2027',
        action: 'scroll',
      },
      {
        id: 'whatsapp-contacto-nav',
        label: 'Contáctanos por WhatsApp (+591 72893007)',
        description: 'Atención directa de Secretaría · Calle Arenales #210, Sucre.',
        href: WHATSAPP_CONTACT_URL,
        action: 'whatsapp',
      },
      {
        id: 'guia-familias',
        label: 'Guía Gratuita para Familias (PDF)',
        description: 'Descarga nuestra guía práctica para la Gestión 2027.',
        href: '#guia-gratuita',
        action: 'scroll',
      },
    ],
  },
  {
    id: 'comunidad',
    label: 'Comunidad',
    subHeading: 'COMUNIDAD',
    items: [
      {
        id: 'familias',
        label: 'Portal de Padres de Familia',
        description: 'Acceso directo a Fielding App para seguimiento estudiantil.',
        href: '#portal',
        action: 'portal',
      },
      {
        id: 'estudiantes',
        label: 'Vida Estudiantil y Eventos 2026',
        description: 'VI Aniversario, Robótica, FICAM, Ecología y Teatro bilingüe.',
        href: '#noticias-eventos',
        action: 'scroll',
      },
      {
        id: 'docentes',
        label: 'Cuerpo Docente y PDC',
        description: 'Planificación curricular oficial y cuadernos pedagógicos.',
        href: '#portal',
        action: 'portal',
      },
      {
        id: 'boletin-nav',
        label: 'Boletín y Comunicados',
        description: 'Suscríbete para recibir novedades institucionales.',
        href: '#boletin',
        action: 'scroll',
      },
    ],
  },
  {
    id: 'noticias',
    label: 'Noticias y Eventos',
    subHeading: 'GESTIÓN 2026',
    items: [
      {
        id: 'ultimas-noticias',
        label: 'Noticias y Eventos 2026',
        description: 'VI Aniversario, FICAM, MSTRONIC, Recicla Emprende y CEFIR VERA.',
        href: '#noticias-eventos',
        action: 'scroll',
      },
      {
        id: 'archivo-noticias',
        label: 'Ver Todas las Publicaciones 2026',
        description: 'Explora el archivo fotográfico completo de la Gestión 2026.',
        href: '#noticias-eventos',
        action: 'news-all',
      },
      {
        id: 'vida-inst-carrusel',
        label: 'Carrusel Fotográfico Institucional',
        description: 'Momentos reales de nuestra comunidad escolar 2026.',
        href: '#vida-institucional',
        action: 'scroll',
      },
    ],
  },
];

export const QUICK_LINKS: QuickLinkItem[] = [
  {
    id: 'ql-preinscripcion',
    label: 'Formulario Gestión 2027',
    badge: 'ABIERTA',
    href: '#formulario-gestion-2027',
    action: 'scroll',
  },
  {
    id: 'ql-niveles',
    label: 'Inicial (1ra/2da), Primaria y Secundaria',
    href: '#niveles-educativos',
    action: 'scroll',
  },
  {
    id: 'ql-fielding-app',
    label: 'Fielding App (Portal)',
    badge: 'EN VIVO',
    href: '#portal',
    action: 'portal',
  },
  {
    id: 'ql-noticias',
    label: 'Eventos Gestión 2026',
    href: '#noticias-eventos',
    action: 'scroll',
  },
  {
    id: 'ql-whatsapp',
    label: 'Contáctanos (WhatsApp +591 72893007)',
    href: WHATSAPP_CONTACT_URL,
    external: true,
    action: 'whatsapp',
  },
  {
    id: 'ql-contacto',
    label: 'Sede Oficial: Calle Arenales #210',
    href: '#contacto',
    action: 'scroll',
  },
];

export const FIELDING_APP_ROLES: FieldingAppRole[] = [
  {
    id: 'parent',
    title: 'Padres de Familia',
    subtitle: 'Calificaciones 4D en vivo, boletines, agenda escolar y chat directo.',
    badge: 'Familias',
    demoUser: 'fam_aliaga.ramos',
  },
  {
    id: 'student',
    title: 'Estudiantes',
    subtitle: 'Seguimiento de materias, tareas, nivel de inglés MCER y comunicados.',
    badge: 'Estudiantes',
    demoUser: 'est_aliaga.ramos',
  },
  {
    id: 'teacher',
    title: 'Docentes Titulares',
    subtitle: 'Planificación PDC oficial SEP, planes de clase y Cuadernos Drive.',
    badge: 'Docentes',
    demoUser: 'prof_ivan.mancilla',
  },
  {
    id: 'staff',
    title: 'Personal Administrativo',
    subtitle: 'Filiación estudiantil, comunicados institucionales y soporte familiar.',
    badge: 'Administración',
    demoUser: 'admin_secretaria',
  },
  {
    id: 'admin',
    title: 'Dirección General',
    subtitle: 'Matriz SIGED centralizadora, cuadro de honor y auditoría académica.',
    badge: 'Dirección',
    demoUser: 'admin_direccion',
  },
];
