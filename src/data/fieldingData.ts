import type {
  AcademicLevel,
  AdmissionTrack,
  CourseOptionGroup,
  DownloadableGuide,
  EducationalPillar,
  ExtracurricularClub,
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
  hours: 'Lunes a Viernes de 8:00 a 13:00',
  motto: 'Una Educación para la Vida',
  anniversaryLabel: '6 AÑOS',
  anniversarySub: '2020 a 2026',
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
    'Brindar educación de calidad con enfoque ambiental, enseñanza del inglés y formación por competencias, creando espacios de aprendizaje útiles e innovadores que aporten a la comunidad.',
  vision:
    'Formar bachilleres con sólida preparación académica y proyección para la vida, conscientes del cuidado ambiental y con dominio en inglés, lenguaje, matemáticas y tecnología.',
  values: [
    'Conciencia ambiental',
    'Compromiso con la excelencia',
    'Superación constante',
    'Competitividad',
    'Compromiso social',
  ] as const,
};

export const EDUCATIONAL_APPROACH_SUMMARY =
  'Trabajamos desde Nivel Inicial (1ra y 2da Sección) hasta Secundaria con metodologías STEAM. Los estudiantes aprenden resolviendo proyectos reales y cuidando el entorno.';

export const EDUCATIONAL_APPROACH: readonly EducationalPillar[] = [
  {
    id: 'abp',
    title: 'Aprendizaje Basado en Proyectos',
    description:
      'Cada curso aplica lo aprendido en ferias científicas, talleres STEAM y proyectos prácticos vinculados a su entorno.',
    icon: 'projects',
  },
  {
    id: 'habilidades-socioemocionales',
    title: 'Habilidades Sociales y Emocionales',
    description:
      'Fomentamos el respeto, el trabajo en equipo y la autonomía desde 1ra Sección de Inicial hasta 6° de Secundaria.',
    icon: 'social',
  },
  {
    id: 'innovacion-tecnologica',
    title: 'Tecnología y Herramientas Digitales',
    description:
      'Integramos computación y robótica educativa en el trabajo diario de aula.',
    icon: 'tech',
  },
] as const;

export const EXTRACURRICULAR_CLUBS: readonly ExtracurricularClub[] = [
  {
    id: 'club-computacion',
    name: 'Club de Computación',
    category: 'Tecnología',
    description:
      'Prácticas de programación, lógica digital y herramientas informáticas aplicadas al estudio diario.',
    icon: 'code',
  },
  {
    id: 'club-ingles',
    name: 'Club de Inglés',
    category: 'Idiomas MCER',
    description:
      'Práctica oral y comprensión del inglés según los niveles del Marco Común Europeo (A1 a C1).',
    icon: 'language',
  },
  {
    id: 'club-robotica',
    name: 'Club de Robótica',
    category: 'STEAM',
    description:
      'Diseño de circuitos y prototipos para ferias internas y torneos como MSTRONIC 2026.',
    icon: 'robotics',
  },
  {
    id: 'brigada-ecologica',
    name: 'Brigada Ecológica',
    category: 'Sostenibilidad',
    description:
      'Campañas de reforestación, visitas al Biocentro CEFIR VERA y proyectos de reutilización en Recicla Emprende.',
    icon: 'eco',
  },
  {
    id: 'deportes-cultura',
    name: 'Deportes, Oratoria y Arte',
    category: 'Formación Integral',
    description:
      "Obras de teatro en inglés (Fielding's Oscar), pintura, música de cámara, oratoria Final Speech y deporte escolar.",
    icon: 'sports',
  },
] as const;

export const ADMISSION_TRACKS_2027: readonly AdmissionTrack[] = [
  {
    id: 'regular',
    label: 'ALUMNO REGULAR (Continuidad 2027)',
    badge: 'Confirmación 2027',
    summary:
      'Para estudiantes ya inscritos en el Colegio Fielding Bolivia que continúan en la Gestión 2027.',
    steps: [
      {
        stepNumber: 1,
        title: 'Confirmación de Continuidad 2027',
        description:
          'Llena la pestaña "Continuidad 2027" del Formulario Gestión 2027 y envíala por WhatsApp a Administración (+591 72893007).',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Ratificación en Secretaría',
        description:
          'Presenta el formulario firmado o confirma en Secretaría (Calle Arenales #210, Lunes a Viernes de 8:00 a 13:00) para asegurar la vacante 2027.',
        icon: 'payment',
      },
    ],
  },
  {
    id: 'nuevo',
    label: 'ALUMNO NUEVO',
    badge: '4 Pasos • Gestión 2027',
    summary:
      'Para estudiantes que ingresan por primera vez a Nivel Inicial (1ra o 2da Sección), Nivel Primario o Nivel Secundario.',
    steps: [
      {
        stepNumber: 1,
        title: 'Preinscripción 2027 por WhatsApp',
        description:
          'Completa la pestaña "Preinscripción 2027" del Formulario Gestión 2027 y envíala directo a Administración.',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Entrega de documentos',
        description: 'Presentar en Secretaría (Calle Arenales #210, Sucre) los documentos requeridos:',
        documents: [
          'Libreta Original del curso anterior (para 2da Sección, Primaria o Secundaria)',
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
          'Realiza el registro administrativo presentando el comprobante en Secretaría.',
        icon: 'payment',
      },
      {
        stepNumber: 4,
        title: 'Entrevista familiar',
        description:
          'Reunión de bienvenida entre padres de familia, Dirección General y coordinación pedagógica.',
        icon: 'interview',
      },
    ],
  },
  {
    id: 'traslado',
    label: 'ALUMNO TRASLADO',
    badge: 'Transferencia RUDE',
    summary:
      'Para estudiantes que llegan de otra unidad educativa y continúan sus estudios en Colegio Fielding Bolivia.',
    steps: [
      {
        stepNumber: 1,
        title: 'Solicitud de Preinscripción 2027',
        description:
          'Envía el Formulario Gestión 2027 en modalidad "Preinscripción / Traslado" anotando el curso y colegio de procedencia.',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Documentos de traslado',
        description: 'Entrega en Calle Arenales #210 la carpeta completa para validar el código RUDE:',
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
          'Registra la reserva de cupo presentando el comprobante correspondiente en Secretaría.',
        icon: 'payment',
      },
      {
        stepNumber: 4,
        title: 'Entrevista y ubicación MCER',
        description:
          'Entrevista personal con los padres y una evaluación diagnóstica sencilla del nivel de inglés.',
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

  /* Hero & Community Highlights: Real Gestión 2026 Photographs */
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
    alt: "Elenco estudiantil sobre el escenario teatral durante Fielding's Oscar 2026 en Sucre",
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

  /* 4 Educational Levels: Real Photos Including Young Inicial Kids */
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
    alt: "Presentación escénica en inglés durante Fielding's Oscar 2026",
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
      'Formación escolar desde Nivel Inicial (1ra y 2da Sección) hasta Secundaria con proyectos STEAM, educación ambiental e inglés por niveles MCER.',
    ctaLabel: 'CONTÁCTANOS',
    ctaAction: 'whatsapp',
    media: MEDIA_ASSETS.clausuraComunidad,
  },
  {
    id: 'slide-2',
    indexNumber: 2,
    eyebrow: 'COLEGIO FIELDING BOLIVIA • CALLE ARENALES #210, SUCRE',
    title: '6 AÑOS EN SUCRE',
    subtitle:
      'Seis gestiones escolares trabajando junto a las familias en Calle Arenales #210.',
    ctaLabel: 'VIDA INSTITUCIONAL',
    ctaAction: 'life',
    media: MEDIA_ASSETS.desfileAbanderados,
  },
  {
    id: 'slide-3',
    indexNumber: 3,
    eyebrow: 'METODOLOGÍA STEAM, ROBÓTICA Y OLIMPIADAS FICAM 2026',
    title: 'ROBÓTICA Y CIENCIAS',
    subtitle:
      'En la Feria de Robótica 2026, el Torneo MSTRONIC y las Olimpiadas FICAM, los estudiantes aplican electrónica, programación y física.',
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
      'Registra la continuidad o solicita preinscripción para Inicial (1ra y 2da Sección), Primaria o Secundaria.',
    ctaLabel: 'FORMULARIO 2027',
    ctaAction: 'admissions',
    media: MEDIA_ASSETS.fieldingsOscarElenco,
  },
];

export const PILLAR_CARDS: PillarCard[] = [
  {
    id: 'pillar-nosotros',
    category: 'NOSOTROS',
    leadText: 'Seis años en Sucre',
    featuredTitle: 'TRAYECTORIA',
    description: 'Misión, visión, educación ambiental y trabajo diario en aula.',
    targetSectionId: 'sobre-nosotros',
    actionType: 'scroll',
    media: MEDIA_ASSETS.actoCentralReconocimiento,
  },
  {
    id: 'pillar-academica',
    category: 'PROPUESTA ACADÉMICA',
    leadText: 'Inicial a Secundaria',
    featuredTitle: 'NIVELES 2027',
    description: 'Nivel Inicial (1ra y 2da Sección), Primaria, Secundaria, STEAM e inglés MCER.',
    targetSectionId: 'niveles-educativos',
    actionType: 'scroll',
    media: MEDIA_ASSETS.nivelInicialPrimera,
  },
  {
    id: 'pillar-admisiones',
    category: 'ADMISIONES 2027',
    leadText: 'Registro directo',
    featuredTitle: 'GESTIÓN 2027',
    description: 'Continuidad y Preinscripción 2027 por WhatsApp con Secretaría.',
    targetSectionId: 'formulario-gestion-2027',
    actionType: 'scroll',
    media: MEDIA_ASSETS.gobiernoEstudiantilPosesion,
  },
  {
    id: 'pillar-noticias',
    category: 'GESTIÓN 2026',
    leadText: 'Actividades reales',
    featuredTitle: 'EVENTOS',
    description: "VI Aniversario, FICAM 2026, Robótica MSTRONIC, Recicla Emprende y Fielding's Oscar.",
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
    title: 'Nivel Inicial (1ra Sección)',
    subtitle: 'Estimulación y juego creativo',
    description:
      'Estimulación temprana, juego creativo, primer contacto con el inglés y convivencia grupal en un ambiente cuidado.',
    highlights: [
      'Estimulación temprana y psicomotricidad',
      'Juego creativo e iniciación bilingüe en inglés',
      'Atención cercana y hábitos socioemocionales',
    ],
    media: MEDIA_ASSETS.nivelInicialPrimera,
  },
  {
    id: 'inicial-2',
    order: '02',
    stageLabel: 'ETAPA INICIAL • TRANSICIÓN ESCOLAR',
    title: 'Nivel Inicial (2da Sección)',
    subtitle: 'Aprestamiento y autonomía',
    description:
      'Aprestamiento escolar, lectoescritura inicial, pensamiento lógico e inglés lúdico para preparar el paso a Primaria.',
    highlights: [
      'Lectoescritura inicial y razonamiento lógico',
      'Inglés lúdico en rutinas diarias',
      'Autonomía y hábitos de convivencia',
    ],
    media: MEDIA_ASSETS.nivelInicialSegunda,
  },
  {
    id: 'primaria',
    order: '03',
    stageLabel: 'EDUCACIÓN REGULAR • 6 GRADOS',
    title: 'Nivel Primario',
    subtitle: 'Primaria Comunitaria Vocacional (1° a 6° de Primaria)',
    description:
      'Trabajo por proyectos STEAM, ferias de matemáticas y lenguaje, robótica y actividades de educación ambiental.',
    highlights: [
      'Currículo oficial SEP y SIGED con proyectos STEAM',
      'Ferias de Lenguaje, Matemáticas y Recicla Emprende',
      'Acompañamiento pedagógico cercano junto a las familias',
    ],
    media: MEDIA_ASSETS.nivelPrimarioFoto,
  },
  {
    id: 'secundaria',
    order: '04',
    stageLabel: 'FORMACIÓN BACHILLER • 6 GRADOS',
    title: 'Nivel Secundario',
    subtitle: 'Secundaria Comunitaria Productiva (1° a 6° de Secundaria) e inglés MCER A1 a C1',
    description:
      'Preparación preuniversitaria, Olimpiadas Científicas FICAM, robótica competitiva, oratoria Final Speech e inglés por niveles MCER.',
    highlights: [
      'Inglés progresivo por niveles MCER (A1 a C1)',
      'Olimpiadas FICAM, Torneo MSTRONIC y Gobierno Estudiantil',
      'Orientación para proyectos de vida y estudio superior',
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
    title: 'Acto Central del VI Aniversario',
    caption:
      'Estudiantes, docentes y familias se reunieron en Sucre para conmemorar seis años de actividad escolar y educación ambiental.',
    media: MEDIA_ASSETS.actoCentralReconocimiento,
  },
  {
    id: 'life-2',
    eventLabel: 'Desfile VI Aniversario',
    category: 'CULTURA CÍVICA • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Desfile institucional por Sucre',
    caption:
      'Abanderados, banda escolar y delegaciones de todos los niveles recorrieron la ciudad por el sexto aniversario del colegio.',
    media: MEDIA_ASSETS.desfileAbanderados,
  },
  {
    id: 'life-3',
    eventLabel: 'Feria de Robótica 2026',
    category: 'STEAM Y TECNOLOGÍA • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Prototipos escolares en prueba',
    caption:
      'Los estudiantes armaron y programaron robots funcionales aplicando conceptos básicos de electrónica y mecánica.',
    media: MEDIA_ASSETS.feriaRoboticaPrototipos,
  },
  {
    id: 'life-4',
    eventLabel: 'Primer Torneo MSTRONIC 2026',
    category: 'ROBÓTICA COMPETITIVA • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Participación en el Torneo MSTRONIC',
    caption:
      'El equipo del colegio compitió frente a delegaciones estudiantiles de Chuquisaca con sus robots programados.',
    media: MEDIA_ASSETS.torneoMstronicDelegacion,
  },
  {
    id: 'life-5',
    eventLabel: 'Olimpiadas Científicas FICAM 2026',
    category: 'CIENCIAS EXACTAS • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Diplomas y medallas en FICAM 2026',
    caption:
      'Estudiantes de Secundaria recibieron medallas y certificados tras las pruebas de matemáticas y física.',
    media: MEDIA_ASSETS.olimpiadasFicamMedallistas,
  },
  {
    id: 'life-6',
    eventLabel: "Fielding's Oscar 2026",
    category: 'ARTE E INGLÉS • 2026',
    dateLabel: 'Gestión 2026',
    title: "Teatro en inglés en Fielding's Oscar 2026",
    caption:
      'Cada curso preparó guiones, vestuario y escenas completas interpretadas en inglés frente a las familias.',
    media: MEDIA_ASSETS.fieldingsOscarElenco,
  },
  {
    id: 'life-7',
    eventLabel: 'Feria de Lenguaje: Pequeños Lectores',
    category: 'INICIAL Y PRIMARIA • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Pequeños Lectores, Grandes Saberes',
    caption:
      'Niñas y niños de Inicial y primeros grados compartieron cuentos, lecturas y declamaciones ante sus familias.',
    media: MEDIA_ASSETS.feriaLenguajePequenosLectores,
  },
  {
    id: 'life-8',
    eventLabel: 'Exposición de Arte 2026',
    category: 'ARTES PLÁSTICAS • 2026',
    dateLabel: 'Gestión 2026',
    title: 'Pintura y cerámica estudiantil',
    caption:
      'Muestra anual de lienzos sobre caballete y piezas de cerámica trabajadas durante las clases de arte.',
    media: MEDIA_ASSETS.exposicionArteCaballetes,
  },
  {
    id: 'life-9',
    eventLabel: 'Visita Biocentro Ecológico CEFIR VERA',
    category: 'ECOLOGÍA • 2026',
    dateLabel: 'Yotala • 2026',
    title: 'Salida de campo al Biocentro CEFIR VERA',
    caption:
      'La visita a Yotala acercó a los estudiantes a prácticas agroecológicas y al cuidado de animales de granja.',
    media: MEDIA_ASSETS.biocentroYotalaGrupo,
  },
  {
    id: 'life-10',
    eventLabel: 'Acto Clausura Gestión 2026',
    category: 'COMUNIDAD • 2026',
    dateLabel: 'Diciembre 2026',
    title: 'Cierre de la Gestión 2026',
    caption:
      'La clausura reunió música de cuerdas y reconocimientos escolares antes de iniciar la Gestión 2027.',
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
      'Estudiantes, docentes y familias celebraron seis años del colegio en Sucre con misa, acto central y desfile.',
    fullStory: [
      'El Colegio Fielding Bolivia cumplió su Sexto Aniversario (2020 a 2026) con una semana de actividades junto a estudiantes de Inicial, Primaria y Secundaria.',
      'Durante el Acto Central se entregaron reconocimientos a estudiantes y docentes, y luego la comunidad educativa participó en el Desfile VI Aniversario por Sucre.',
      'La jornada cerró con el lema institucional: "¡Fielding, una educación para la vida!".',
    ],
    location: 'Colegio Fielding Bolivia • Calle Arenales #210, Sucre',
    highlights: [
      'Acto Central, Misa y Desfile oficial en Sucre',
      'Participación de Inicial, Primaria y Secundaria',
      'Seis años de enseñanza ambiental e inglés MCER',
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
      'Estudiantes de Secundaria obtuvieron medallas y diplomas de honor en las Olimpiadas Científicas FICAM.',
    fullStory: [
      'La delegación de nivel Secundario representó al Colegio Fielding Bolivia en las Olimpiadas Científicas FICAM 2026, logrando premios en Matemáticas y Física.',
      'Los participantes se prepararon junto a sus docentes titulares en sesiones dedicadas a la resolución de problemas y análisis científico.',
    ],
    location: 'Auditorio Científico • Sucre, Bolivia',
    highlights: [
      'Medallas y certificados de honor FICAM 2026',
      'Preparación guiada por docentes de ciencias',
      'Participación de Nivel Secundario',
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
      'Los estudiantes exhibieron prototipos propios en la feria escolar y compitieron en el Primer Torneo MSTRONIC 2026.',
    fullStory: [
      'La Feria de Robótica 2026 y la participación en el Primer Torneo de Robótica MSTRONIC 2026 mostraron el trabajo práctico del Club de Robótica en Sucre.',
      'Los equipos probaron seguidores de línea, vehículos autónomos y placas programables en circuitos cronometrados.',
    ],
    location: 'Campus Fielding (Calle Arenales #210) y Sede MSTRONIC, Sucre',
    highlights: [
      'Prototipos autónomos en la Feria de Robótica 2026',
      'Delegación oficial en el Primer Torneo MSTRONIC 2026',
      'Prácticas de electrónica, programación y física',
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
      'Estudiantes presentaron productos útiles elaborados con materiales recuperados en la jornada ambiental del colegio.',
    fullStory: [
      'Recicla Emprende 2026 reunió a cursos, docentes y padres de familia alrededor de proyectos escolares basados en reutilización y economía circular.',
      'Cada grupo expuso objetos funcionales y propuestas de emprendimiento elaboradas con material reciclado.',
    ],
    location: 'Colegio Fielding Bolivia • Calle Arenales #210, Sucre',
    highlights: [
      'Objetos útiles creados con material reutilizado',
      'Participación de familias y docentes',
      'Educación ambiental integrada al trabajo STEAM',
    ],
    media: MEDIA_ASSETS.reciclaEmprendeStands,
  },
  {
    id: 'fieldings-oscar-2026',
    kind: 'EVENTO',
    month: 'NOVIEMBRE',
    day: '18',
    year: '2026',
    title: "FIELDING'S OSCAR 2026",
    excerpt:
      'Los cursos montaron obras breves y presentaciones escénicas en inglés ante las familias en Sucre.',
    fullStory: [
      "La edición 2026 de Fielding's Oscar reunió actuaciones, escenografía y diálogos en idioma inglés preparados por los propios estudiantes.",
      'La actividad permitió practicar pronunciación, memoria y trabajo escénico dentro del programa transversal MCER.',
    ],
    location: 'Teatro Cultural • Sucre, Bolivia',
    highlights: [
      'Obras teatrales y premiación artística 2026',
      'Práctica oral del inglés sobre escenario',
      'Producción colectiva de vestuario y guiones',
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
      'Niñas y niños de Inicial y Primaria presentaron cuentos, afiches y lecturas frente al público.',
    fullStory: [
      'En la feria "Pequeños Lectores, Grandes Saberes", estudiantes de Inicial y primeros grados de Primaria contaron historias y leyeron textos preparados en aula.',
      'Estas presentaciones ayudan a ampliar el vocabulario y a ganar seguridad al hablar delante de otras personas.',
    ],
    location: 'Patio Infantil • Calle Arenales #210, Sucre',
    highlights: [
      'Participación de Nivel Inicial y Primaria',
      'Lectura en voz alta y narración de cuentos',
      'Medallas de reconocimiento para cada participante',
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
      'Estudiantes recorrieron el biocentro en Yotala para conocer de cerca prácticas agroecológicas y animales de granja.',
    fullStory: [
      'Los cursos visitaron el Biocentro Ecológico CEFIR VERA en Yotala como parte de las salidas de Ciencias Naturales.',
      'Durante el recorrido observaron cultivos locales, manejo del suelo y cuidado de animales en granja.',
    ],
    location: 'Biocentro Ecológico CEFIR VERA • Yotala, Chuquisaca',
    highlights: [
      'Práctica de Ciencias Naturales fuera del aula',
      'Contacto directo con agroecología y granja educativa',
      'Convivencia escolar al aire libre',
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
      'Cuadros sobre caballete y piezas de cerámica creadas por los estudiantes se exhibieron para las familias.',
    fullStory: [
      'La Exposición de Arte 2026 reunió pinturas, dibujos y trabajos en cerámica hechos a lo largo del año escolar en los distintos grados.',
      'Padres y familiares visitaron la muestra para conocer de cerca el avance plástico de sus hijos.',
    ],
    location: 'Salón de Exposiciones • Calle Arenales #210, Sucre',
    highlights: [
      'Más de 50 obras en caballetes y cerámica',
      'Trabajos de distintos cursos del colegio',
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
      'Estudiantes de Secundaria presentaron platos típicos de distintos países y danzas culturales exponiendo en inglés.',
    fullStory: [
      'En la Feria Gastronómica y Cultural de Secundaria, cada curso representó a un país con vestimenta tradicional, recetas y bailes.',
      'Las exposiciones se realizaron en inglés como práctica directa del programa transversal MCER (A1 a C1).',
    ],
    location: 'Patio Cultural • Sucre, Bolivia',
    highlights: [
      'Exposiciones culturales y gastronómicas en inglés',
      'Danzas típicas internacionales en vivo',
      'Práctica evaluada por niveles MCER',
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
      'La Brigada Ambiental y docentes del colegio plantaron nuevos árboles en Sucre durante la jornada de reforestación.',
    fullStory: [
      'Integrantes de la Brigada Ambiental, estudiantes y profesores sembraron plantines en áreas verdes de Sucre durante Reforestación Fielding 2026.',
      'La jornada buscó enseñar con hechos concretos el cuidado del suelo y del arbolado urbano.',
    ],
    location: 'Áreas Verdes • Sucre, Chuquisaca',
    highlights: [
      'Plantación organizada por la Brigada Ambiental Fielding',
      'Cuidado de áreas verdes locales',
      'Participación de estudiantes y familias',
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
      'Juegos de cálculo, Math Kart y retos de geometría mostraron aplicaciones prácticas de las matemáticas en Primaria.',
    fullStory: [
      'Con estaciones como Math Kart y desafíos geométricos inspirados en entornos digitales, los estudiantes explicaron reglas matemáticas jugando.',
      'Las familias recorrieron los puestos resolviendo acertijos preparados y guiados por los mismos alumnos.',
    ],
    location: 'Campus Fielding • Calle Arenales #210, Sucre',
    highlights: [
      'Proyectos matemáticos creados en aula',
      'Juegos lógicos, geometría y cálculo mental',
      'Presentaciones orales desde Primaria',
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
      'Discursos en inglés, ensamble de cuerdas y entrega de diplomas cerraron la Gestión 2026 rumbo a las inscripciones 2027.',
    fullStory: [
      'El Acto de Clausura Gestión 2026 reunió al ensamble de cuerdas, las presentaciones en inglés de Final Speech y la entrega de diplomas de cierre.',
      'Con este acto damos paso al registro de Continuidad y Preinscripciones para la Gestión 2027 en Inicial (1ra y 2da Sección), Primaria y Secundaria.',
    ],
    location: 'Colegio Fielding Bolivia • Calle Arenales #210, Sucre',
    highlights: [
      'Presentaciones orales en inglés Final Speech 2026',
      'Ensamble de cuerdas y reconocimientos escolares',
      'Apertura del Formulario Gestión 2027',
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
  lead: 'Puntos prácticos para comparar opciones escolares antes de inscribir:',
  bulletPoints: [
    'Oferta completa en Inicial (1ra y 2da Sección), Primaria y Secundaria',
    'Proyectos STEAM, educación ambiental e inglés transversal MCER (A1 a C1)',
    'Acompañamiento pedagógico cercano y comunicación directa con las familias',
    'Atención en Calle Arenales #210, Sucre (+591 72893007)',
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
        label: 'Atención a Padres de Familia',
        description: 'Comunicación directa con Secretaría y Dirección en Calle Arenales #210.',
        href: '#contacto',
        action: 'scroll',
      },
      {
        id: 'estudiantes',
        label: 'Vida Estudiantil y Eventos 2026',
        description: 'VI Aniversario, Robótica, FICAM, Ecología y Teatro bilingüe.',
        href: '#noticias-eventos',
        action: 'scroll',
      },
      {
        id: 'vida-comunidad-nav',
        label: 'Vida Institucional · Galería 2026',
        description: 'Fotografías reales de nuestra comunidad educativa en acción.',
        href: '#vida-institucional',
        action: 'scroll',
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
