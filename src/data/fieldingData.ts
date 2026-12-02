import type {
  AdmissionTrack,
  DownloadableGuide,
  EducationalPillar,
  ExtracurricularClub,
  FieldingAppRole,
  HeroSlide,
  MediaAssetRef,
  NavSection,
  NewsEventItem,
  OfficialExternalLink,
  PillarCard,
  QuickLinkItem,
  SocialLink,
  VideoChapter,
} from '../types/portal';

export const FIELDING_APP_URL =
  import.meta.env.VITE_FIELDING_APP_URL || 'https://teacherivan1.github.io/fielding-project/';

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
  street: 'Arenales #330',
  address: 'Arenales #330 • Sucre, Bolivia',
  phone: '72893007',
  phoneHref: 'tel:+59172893007',
  email: 'colegiofielding@gmail.com',
  supportEmail: 'colegiofielding@gmail.com',
  hours: 'Lunes – Viernes: 8:00 a 13:00',
  motto: 'Una Educación para la Vida',
  anniversaryLabel: '6 AÑOS',
  anniversarySub: '2020 – 2026',
  copyrightYear: 2026,
  levels: 'Inicial, Primaria y Secundaria Comunitaria Vocacional',
  academicYear: 'Gestión 2027',
};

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
  'En el Colegio Fielding adoptamos un enfoque educativo integral orientado al desarrollo de habilidades. Implementamos metodologías STEAM que fomentan el pensamiento crítico, la creatividad, el cuidado ambiental y la resolución de problemas reales en nuestros estudiantes.';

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
      'Fomentamos empatía, liderazgo solidario, trabajo en equipo, autonomía y gestión emocional desde el nivel inicial hasta secundaria.',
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
      'Potencia la creatividad, la electrónica y la resolución de problemas mediante prototipos y torneos intercolegiales.',
    icon: 'robotics',
  },
  {
    id: 'brigada-ecologica',
    name: 'Brigada Ecológica',
    category: 'Sostenibilidad',
    description:
      'Promueve la conciencia ambiental, el reciclaje creativo (Reciclo Emprende) y acciones sostenibles en la comunidad.',
    icon: 'eco',
  },
  {
    id: 'deportes-cultura',
    name: 'Deportes y Cultura',
    category: 'Formación Integral',
    description:
      'Disciplinas deportivas competitivas (basketball, tenis de mesa), teatro escolar, oratoria y ferias culturales.',
    icon: 'sports',
  },
] as const;

export const ADMISSION_TRACKS_2027: readonly AdmissionTrack[] = [
  {
    id: 'nuevo',
    label: 'ALUMNO NUEVO',
    badge: '4 Pasos • Gestión 2027',
    summary:
      'Estudiantes que ingresan por primera vez a nuestra comunidad educativa en Nivel Inicial, Primario o Secundario.',
    steps: [
      {
        stepNumber: 1,
        title: 'Preinscripción 2027',
        description:
          'Llenar el formulario de preinscripción 2027 en línea con los datos del estudiante y contacto familiar.',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Entrega de documentos',
        description: 'Presentar en Secretaría (Arenales #330) la documentación oficial requerida:',
        documents: [
          'Libreta Original del curso anterior (segunda sección)',
          'Certificado de Nacimiento original',
          'Fotocopia del CI del estudiante',
          'Fotocopia del CI de los padres o tutores',
          'Libreta de notas',
        ],
        icon: 'docs',
      },
      {
        stepNumber: 3,
        title: 'Pago de primera mensualidad',
        description:
          'Completa el pago correspondiente a la primera mensualidad presentando el voucher de depósito en administración.',
        icon: 'payment',
      },
      {
        stepNumber: 4,
        title: 'Entrevista personal',
        description:
          'Se programa una entrevista personal con los padres de familia junto a coordinación académica y psicología.',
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
        title: 'Preinscripción 2027',
        description:
          'Completar el formulario de preinscripción 2027 indicando el curso y unidad educativa de procedencia.',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Documentos de traslado',
        description: 'Entregar en Secretaría la carpeta completa para validación de código RUDE:',
        documents: [
          'Libreta Original del curso anterior',
          'Certificado de Nacimiento original',
          'Fotocopia del CI del estudiante',
          'Fotocopia del CI de los padres o tutores',
          'Libreta de notas y boletín actualizado',
        ],
        icon: 'docs',
      },
      {
        stepNumber: 3,
        title: 'Pago de primera mensualidad',
        description:
          'Registrar la reserva de plaza mediante el pago de la primera mensualidad presentando el voucher de depósito.',
        icon: 'payment',
      },
      {
        stepNumber: 4,
        title: 'Entrevista y ubicación MCER',
        description:
          'Entrevista personal con padres y coordinación/psicología, más valoración diagnóstica de nivel de inglés.',
        icon: 'interview',
      },
    ],
  },
  {
    id: 'regular',
    label: 'ALUMNO REGULAR (Actual)',
    badge: 'Ratificación 2027',
    summary:
      'Estudiantes actualmente inscritos en el Colegio Fielding Bolivia que renuevan su cupo para la Gestión 2027.',
    steps: [
      {
        stepNumber: 1,
        title: 'Ratificación de Preinscripción 2027',
        description:
          'Llenar el formulario de preinscripción 2027 para confirmar continuidad de cupo y actualizar datos de contacto familiar.',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Confirmación en Secretaría',
        description:
          'Presentar voucher de primera mensualidad en horario de atención (Lunes – Viernes 8:00 a 13:00, Arenales #330) para activar el curso en Fielding App.',
        icon: 'payment',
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
  heroCommunity: {
    id: 'hero-community',
    src: './images/hero/hero-community.jpg',
    refPath: 'images-ref/hero/hero-community.jpg',
    alt: 'Estudiantes del Colegio Fielding Bolivia conversando y sonriendo en el jardín del campus en Sucre',
    category: 'hero',
    aspectRatio: '16:9',
    origin: 'generated',
  },
  heroCampus: {
    id: 'hero-campus',
    src: './images/hero/hero-campus.jpg',
    refPath: 'images-ref/hero/hero-campus.jpg',
    alt: 'Patio central soleado e instalaciones arquitectónicas inspiradas en el Colegio Fielding Bolivia en Sucre',
    category: 'hero',
    aspectRatio: '16:9',
    origin: 'generated',
  },
  heroRobotics: {
    id: 'hero-robotics',
    src: './images/hero/hero-robotics.jpg',
    refPath: 'images-ref/hero/hero-robotics.jpg',
    alt: 'Estudiantes del Colegio Fielding Bolivia presentando su prototipo en la Feria de Robótica educativa',
    category: 'hero',
    aspectRatio: '16:9',
    origin: 'enhanced-real',
  },
  heroBilingual: {
    id: 'hero-bilingual',
    src: './images/hero/hero-bilingual.jpg',
    refPath: 'images-ref/hero/hero-bilingual.jpg',
    alt: 'Feria cultural y bilingüe en patio colonial de Sucre con estudiantes y docentes del Colegio Fielding Bolivia',
    category: 'hero',
    aspectRatio: '16:9',
    origin: 'generated',
  },
  aboutCommunity: {
    id: 'about-community',
    src: './images/editorial/about-community.jpg',
    refPath: 'images-ref/editorial/about-community.jpg',
    alt: 'Estudiantes del Colegio Fielding Bolivia compartiendo una jornada educativa al aire libre en Sucre',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  enfoqueSteam: {
    id: 'enfoque-steam',
    src: './images/editorial/enfoque-steam.jpg',
    refPath: 'images-ref/editorial/enfoque-steam.jpg',
    alt: 'Estudiantes del Colegio Fielding Bolivia exponiendo proyectos STEAM y reciclaje creativo ante docentes',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  videoPoster: {
    id: 'video-poster',
    src: './images/editorial/video-poster.jpg',
    refPath: 'images-ref/editorial/video-poster.jpg',
    alt: 'Estudiantes del Colegio Fielding Bolivia desfilando con orgullo por las calles históricas de Sucre',
    category: 'editorial',
    aspectRatio: '16:9',
    origin: 'enhanced-real',
  },
  pillarNosotros: {
    id: 'pillar-nosotros',
    src: './images/editorial/pillar-nosotros.jpg',
    refPath: 'images-ref/editorial/pillar-nosotros.jpg',
    alt: 'Acto de reconocimiento en el VI Aniversario del Colegio Fielding Bolivia',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  pillarAcademico: {
    id: 'pillar-academico',
    src: './images/editorial/pillar-academico.jpg',
    refPath: 'images-ref/editorial/pillar-academico.jpg',
    alt: 'Estudiante de secundaria exponiendo en sesión de oratoria y liderazgo académico',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  pillarAdmisiones: {
    id: 'pillar-admisiones',
    src: './images/editorial/pillar-admisiones.jpg',
    refPath: 'images-ref/editorial/pillar-admisiones.jpg',
    alt: 'Comunidad estudiantil del nivel secundaria del Colegio Fielding Bolivia en actividad recreativa',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  pillarNoticias: {
    id: 'pillar-noticias',
    src: './images/editorial/pillar-noticias.jpg',
    refPath: 'images-ref/editorial/pillar-noticias.jpg',
    alt: 'Estudiantes de nivel primaria en presentación artística y teatral escolar',
    category: 'editorial',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  newsReciclo: {
    id: 'news-reciclo',
    src: './images/news/news-reciclo-emprende.jpg',
    refPath: 'images-ref/news/news-reciclo-emprende.jpg',
    alt: 'Docentes y autoridades del Colegio Fielding Bolivia en la iniciativa ambiental Reciclo Emprende 2026',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  newsMateoBasketball: {
    id: 'news-mateo-basketball',
    src: './images/news/news-mateo-basketball.jpg',
    refPath: 'images-ref/news/news-mateo-basketball.jpg',
    alt: 'Mateo Pinaya y delegación deportiva celebrando con trofeo y medallas de basketball junto a dirección y familia',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  newsMatematicas: {
    id: 'news-matematicas',
    src: './images/news/news-feria-matematicas.jpg',
    refPath: 'images-ref/news/news-feria-matematicas.jpg',
    alt: 'Estudiantes del Colegio Fielding Bolivia participando activamente en la Feria de Matemáticas Nivel Primario',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  newsSilverbot: {
    id: 'news-silverbot',
    src: './images/news/news-robotics-silverbot.jpg',
    refPath: 'images-ref/news/news-robotics-silverbot.jpg',
    alt: 'Estudiante del Colegio Fielding Bolivia ganador del Primer Lugar en el Torneo de Robótica SilverBot V2.0',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  newsFicam: {
    id: 'news-ficam',
    src: './images/news/news-olympiads-ficam.jpg',
    refPath: 'images-ref/news/news-olympiads-ficam.jpg',
    alt: 'Delegación del Colegio Fielding Bolivia reconocida en las Olimpiadas Científicas FICAM 2026',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  newsGastronomy: {
    id: 'news-gastronomy',
    src: './images/news/news-gastronomy-fair-real.jpg',
    refPath: 'images-ref/news/news-gastronomy-fair-real.jpg',
    alt: 'Feria Gastronómica y Cultural organizada por el Departamento de Inglés del Colegio Fielding Bolivia',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  newsPingPong: {
    id: 'news-pingpong',
    src: './images/news/news-pingpong-oro.jpg',
    refPath: 'images-ref/news/news-pingpong-oro.jpg',
    alt: 'Competencia de tenis de mesa en los Juegos Intercolegiales donde Fielding obtuvo Medalla de Oro',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  newsMiniChef: {
    id: 'news-minichef',
    src: './images/news/news-minichef-primaria.jpg',
    refPath: 'images-ref/news/news-minichef-primaria.jpg',
    alt: 'Estudiantes de primaria celebrando el taller práctico Mini Chef Fielding 2026',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  newsMistrowic: {
    id: 'news-mistrowic',
    src: './images/news/news-robotica-mistrowic.jpg',
    refPath: 'images-ref/news/news-robotica-mistrowic.jpg',
    alt: 'Equipo estudiantil de robótica del Colegio Fielding Bolivia en el Concurso Intercolegial de Robótica',
    category: 'news',
    aspectRatio: '16:10',
    origin: 'enhanced-real',
  },
  guideCover: {
    id: 'guide-cover',
    src: './images/guides/guide-families-cover.jpg',
    refPath: 'images-ref/guides/guide-families-cover.jpg',
    alt: 'Estudiantes de primaria del Colegio Fielding Bolivia con medallas de reconocimiento junto a su docente',
    category: 'guides',
    aspectRatio: '3:4',
    origin: 'enhanced-real',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    indexNumber: 1,
    eyebrow: 'UNIDAD EDUCATIVA EN SUCRE, BOLIVIA • INICIAL, PRIMARIA Y SECUNDARIA',
    title: 'COLEGIO FIELDING BOLIVIA',
    motto: 'Una Educación para la Vida',
    subtitle:
      'Formación integral con excelencia académica, conciencia ambiental, inglés por niveles MCER y acompañamiento cercano.',
    ctaLabel: 'CONOCER MÁS',
    ctaAction: 'about',
    media: MEDIA_ASSETS.heroCommunity,
  },
  {
    id: 'slide-2',
    indexNumber: 2,
    eyebrow: 'COLEGIO FIELDING BOLIVIA • ARENALES #330, SUCRE',
    title: 'EXPLORA NUESTRO CAMPUS',
    subtitle:
      'Espacios luminosos, aulas colaborativas, laboratorios STEAM y ambientes seguros para el aprendizaje activo.',
    ctaLabel: 'EXPLORAR EL CAMPUS',
    ctaAction: 'tour',
    media: MEDIA_ASSETS.heroCampus,
  },
  {
    id: 'slide-3',
    indexNumber: 3,
    eyebrow: 'METODOLOGÍA STEAM, ROBÓTICA Y CLUBES',
    title: 'INNOVACIÓN Y ROBÓTICA',
    subtitle:
      'Club de Robótica, Club de Computación y preparación para concursos intercolegiales y olimpiadas científicas.',
    ctaLabel: 'COMUNICADOS',
    ctaAction: 'news',
    media: MEDIA_ASSETS.heroRobotics,
  },
  {
    id: 'slide-4',
    indexNumber: 4,
    eyebrow: 'PREINSCRIPCIONES ABIERTAS • GESTIÓN 2027',
    title: 'ADMISIONES ABIERTAS',
    subtitle:
      'Completa tu preinscripción en línea, revisa los requisitos 2027 y agenda una visita personalizada con tu familia.',
    ctaLabel: 'ADMISIONES',
    ctaAction: 'admissions',
    media: MEDIA_ASSETS.heroBilingual,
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
    media: MEDIA_ASSETS.pillarNosotros,
  },
  {
    id: 'pillar-academica',
    category: 'PROPUESTA ACADÉMICA',
    leadText: 'Nuestro',
    featuredTitle: 'CURRÍCULO',
    description: 'Enfoque STEAM, Club de Computación, Club de Inglés MCER y Fielding App.',
    targetSectionId: 'enfoque-educativo',
    actionType: 'scroll',
    media: MEDIA_ASSETS.pillarAcademico,
  },
  {
    id: 'pillar-admisiones',
    category: 'ADMISIONES ONLINE',
    leadText: 'Únete a Nuestra',
    featuredTitle: 'FAMILIA',
    description: 'Preinscripción Gestión 2027 y requisitos para Alumno Nuevo, Traslado y Regular.',
    targetSectionId: 'admisiones',
    actionType: 'scroll',
    media: MEDIA_ASSETS.pillarAdmisiones,
  },
  {
    id: 'pillar-noticias',
    category: 'NOTICIAS Y EVENTOS',
    leadText: 'Entérate de Nuestras',
    featuredTitle: 'NOTICIAS',
    description: 'Reciclo Emprende 2026, deportes, robótica intercolegial y ferias académicas.',
    targetSectionId: 'noticias-eventos',
    actionType: 'scroll',
    media: MEDIA_ASSETS.pillarNoticias,
  },
];

export const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: 'ch-1',
    title: 'Identidad y Tradición en Sucre',
    caption:
      'Seis años construyendo una comunidad educativa referente en calidad académica y conciencia ambiental en Chuquisaca.',
    durationLabel: '00:00 – 00:45',
    media: MEDIA_ASSETS.videoPoster,
  },
  {
    id: 'ch-2',
    title: 'Enfoque STEAM y Proyectos Reales',
    caption:
      'Aprendizaje Basado en Proyectos, desarrollo socioemocional e innovación tecnológica en aulas colaborativas.',
    durationLabel: '00:45 – 01:30',
    media: MEDIA_ASSETS.enfoqueSteam,
  },
  {
    id: 'ch-3',
    title: 'Robótica, Computación e Inglés MCER',
    caption:
      'Nuestros estudiantes destacan en concursos intercolegiales de robótica, ferias de matemáticas y ferias bilingües.',
    durationLabel: '01:30 – 02:15',
    media: MEDIA_ASSETS.heroRobotics,
  },
  {
    id: 'ch-4',
    title: 'Comunidad que Acompaña',
    caption:
      'Familias, docentes y estudiantes conectados en tiempo real a través de nuestra plataforma Fielding App.',
    durationLabel: '02:15 – 03:00',
    media: MEDIA_ASSETS.heroCommunity,
  },
];

export const NEWS_EVENTS: NewsEventItem[] = [
  {
    id: 'reciclo-emprende-2026',
    kind: 'EVENTO',
    month: 'JUNIO',
    day: '24',
    year: '2026',
    title: 'RECICLO EMPRENDE 2026',
    excerpt:
      'Innovación, conciencia ambiental y espíritu emprendedor se unieron en nuestra jornada institucional de proyectos sostenibles.',
    fullStory: [
      'Reciclo Emprende 2026 reafirmó el liderazgo del Colegio Fielding Bolivia en educación ambiental y formación de hábitos sostenibles dentro de la comunidad educativa de Sucre.',
      'Docentes, familias y estudiantes impulsaron propuestas creativas de reutilización y emprendimiento escolar, demostrando cómo el cuidado del entorno se transforma en soluciones prácticas con impacto social.',
      'La actividad forma parte de nuestro sello institucional de conciencia ambiental y Brigada Ecológica.',
    ],
    location: 'Colegio Fielding Bolivia • Arenales #330, Sucre',
    highlights: [
      'Proyectos estudiantiles de reciclaje y emprendimiento',
      'Participación activa de la Brigada Ecológica y familias',
      'Educación ambiental aplicada al currículo STEAM',
    ],
    media: MEDIA_ASSETS.newsReciclo,
  },
  {
    id: 'mateo-pinaya-basketball',
    kind: 'NOTICIA',
    month: 'MARZO',
    day: '05',
    year: '2025',
    title: 'MATEO PINAYA: UN EJEMPLO DE PASIÓN Y DISCIPLINA EN EL BASKETBALL',
    excerpt:
      'Reconocemos el esfuerzo, constancia y liderazgo deportivo de nuestro estudiante campeón, orgullo de toda la familia Fielding.',
    fullStory: [
      'Celebramos con gran orgullo la destacada trayectoria deportiva de Mateo Pinaya en el basketball, quien junto a su equipo alcanzó el podio y recibió el reconocimiento de la dirección, docentes y familias del Colegio Fielding Bolivia.',
      'Su compromiso diario con el entrenamiento y el rendimiento escolar refleja nuestros valores institucionales de superación constante, competitividad sana y trabajo en equipo.',
      'En Fielding promovemos activamente el deporte formativo como motor de disciplina, salud física y liderazgo juvenil.',
    ],
    location: 'Sucre, Chuquisaca',
    highlights: [
      'Reconocimiento institucional al mérito deportivo en Basketball',
      'Ejemplo de equilibrio entre excelencia académica y disciplina deportiva',
      'Acompañamiento cercano de familias y comunidad Fielding',
    ],
    media: MEDIA_ASSETS.newsMateoBasketball,
  },
  {
    id: 'concurso-intercolegial-robotica',
    kind: 'NOTICIA',
    month: 'NOVIEMBRE',
    day: '06',
    year: '2024',
    title: 'CONCURSO INTERCOLEGIAL DE ROBÓTICA',
    excerpt:
      'Nuestro Club de Robótica representó con excelencia al colegio demostrando diseño mecánico, programación y trabajo colaborativo.',
    fullStory: [
      'Los integrantes del Club de Robótica del Colegio Fielding Bolivia brillaron en el Concurso Intercolegial de Robótica, poniendo a prueba prototipos autónomos desarrollados en nuestras sesiones STEAM.',
      'A través de retos cronometrados de electrónica, sensores y programación, los estudiantes aplicaron pensamiento crítico y resolución de problemas en un entorno de sana competencia intercolegial.',
      'Esta participación consolidó la senda de logros tecnológicos que hoy se refleja en campeonatos distritales como SilverBot y MISTROWIC.',
    ],
    location: 'Campeonato Intercolegial • Sucre',
    highlights: [
      'Representación oficial del Club de Robótica Fielding',
      'Programación, electrónica y trabajo en equipo STEAM',
      'Preparación continua con mentoría docente especializada',
    ],
    media: MEDIA_ASSETS.newsMistrowic,
  },
  {
    id: 'feria-matematicas-primaria',
    kind: 'EVENTO',
    month: 'NOVIEMBRE',
    day: '05',
    year: '2024',
    title: 'FERIA DE MATEMÁTICAS NIVEL PRIMARIO',
    excerpt:
      'Estudiantes de Primaria compartieron juegos lógicos, retos geométricos y aplicaciones prácticas de las matemáticas.',
    fullStory: [
      'La Feria de Matemáticas del Nivel Primario transformó el patio del colegio en un laboratorio vivo de razonamiento lógico, cálculo mental y creatividad.',
      'Mediante el Aprendizaje Basado en Proyectos, niñas y niños explicaron con seguridad sus maquetas y desafíos matemáticos a compañeros, padres de familia y jurados invitados.',
      'Fortalecer el gusto por las matemáticas desde edades tempranas es uno de los pilares de nuestra propuesta académica.',
    ],
    location: 'Campus Primaria • Arenales #330, Sucre',
    highlights: [
      'Aprendizaje Basado en Proyectos en Nivel Primario',
      'Desarrollo de pensamiento lógico-matemático y comunicación oral',
      'Participación interactiva de estudiantes y familias',
    ],
    media: MEDIA_ASSETS.newsMatematicas,
  },
  {
    id: 'silverbot-v2',
    kind: 'NOTICIA',
    month: 'NOVIEMBRE',
    day: '27',
    year: '2026',
    title: 'PRIMER LUGAR EN TORNEO DE ROBÓTICA SILVERBOT V2.0',
    excerpt:
      'Nuestro estudiante obtuvo el primer puesto en las categorías Mini Zumo y Zumo 1k, destacando el talento STEM de Fielding.',
    fullStory: [
      'Con gran orgullo felicitamos a nuestra delegación de robótica educativa por conquistar el Primer Lugar en las categorías Mini Zumo y Zumo 1k dentro del prestigioso Torneo de Robótica SilverBot V2.0.',
      'Este logro es el fruto de meses de diseño mecánico, calibración de sensores y programación autónoma desarrollados en el Club de Robótica del Colegio Fielding Bolivia.',
      'Continuamos impulsando el pensamiento lógico, la ingeniería aplicada y el trabajo en equipo desde los primeros años de formación.',
    ],
    location: 'Sucre, Chuquisaca',
    highlights: [
      '1° Lugar — Categoría Mini Zumo',
      '1° Lugar — Categoría Zumo 1k',
      'Club de Robótica Educativa Fielding',
    ],
    media: MEDIA_ASSETS.newsSilverbot,
  },
  {
    id: 'olimpiadas-ficam-2026',
    kind: 'NOTICIA',
    month: 'NOVIEMBRE',
    day: '13',
    year: '2026',
    title: 'DESTACADA PARTICIPACIÓN EN OLIMPIADAS CIENTÍFICAS FICAM 2026',
    excerpt:
      'Estudiantes de nivel secundaria recibieron certificados de honor y medallas por su excelencia en ciencias exactas.',
    fullStory: [
      'La delegación del Colegio Fielding Bolivia brilló en la edición 2026 de las Olimpiadas Científicas FICAM, logrando múltiples reconocimientos en Matemáticas, Física y Pensamiento Científico.',
      'Acompañados por el plantel docente titular y sus familias, nuestros estudiantes demostraron solvencia analítica, disciplina de estudio y entusiasmo por la investigación.',
    ],
    location: 'Auditorio Académico • Sucre',
    highlights: [
      'Diplomas de Honor en Ciencias Exactas',
      'Preparación continua con docentes especialistas',
      'Representación de nivel Secundaria',
    ],
    media: MEDIA_ASSETS.newsFicam,
  },
  {
    id: 'gastronomy-cultural-fair',
    kind: 'EVENTO',
    month: 'OCTUBRE',
    day: '30',
    year: '2026',
    title: 'FERIA GASTRONÓMICA Y CULTURAL — DEPARTAMENTO DE INGLÉS',
    excerpt:
      'Estudiantes de secundaria presentaron culturas y gastronomía internacional íntegramente en idioma inglés.',
    fullStory: [
      'El Departamento y Club de Inglés del Colegio Fielding Bolivia celebró con gran éxito la Feria Gastronómica y Cultural (Gastronomy and Cultural Fair) en un emblemático patio colonial de Sucre.',
      'Los cursos de nivel Secundaria expusieron tradiciones y platillos internacionales comunicándose fluidamente en inglés ante jurados y familias, consolidando nuestro programa transversal MCER (A1 a C1).',
    ],
    location: 'Patio Cultural • Sucre',
    highlights: [
      'Exposiciones 100% en idioma inglés',
      'Certificación de participación por niveles MCER',
      'Integración de familias y comunidad educativa',
    ],
    media: MEDIA_ASSETS.newsGastronomy,
  },
  {
    id: 'intercolegiales-ping-pong',
    kind: 'NOTICIA',
    month: 'OCTUBRE',
    day: '16',
    year: '2026',
    title: 'MEDALLA DE ORO EN JUEGOS INTERCOLEGIALES DE PING PONG',
    excerpt:
      'Excelencia deportiva y juego limpio: nuestra representante alcanzó lo más alto del podio en tenis de mesa.',
    fullStory: [
      'En los Juegos Intercolegiales de Tenis de Mesa disputados en Sucre, el Colegio Fielding Bolivia obtuvo la Medalla de Oro en una final llena de concentración y deportividad.',
      'Felicitamos a nuestra atleta, a su familia y al área de Deportes y Cultura por cultivar hábitos saludables y espíritu de equipo.',
    ],
    location: 'Coliseo Deportivo • Sucre',
    highlights: [
      '1° Lugar y Medalla de Oro Intercolegial',
      'Disciplina de Tenis de Mesa (Ping Pong)',
      'Programa de Deportes y Vida Saludable',
    ],
    media: MEDIA_ASSETS.newsPingPong,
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
    'Enfoque STEAM, Aprendizaje Basado en Proyectos e inglés por niveles MCER',
    'Valores institucionales, conciencia ambiental y habilidades socioemocionales',
    'Seguimiento escolar transparente en tiempo real con Fielding App',
    'Requisitos claros de Admisión 2027 y visita guiada en Arenales #330, Sucre',
  ],
  ctaLabel: 'DESCARGAR PDF',
  fileUrl: './docs/guia-familias-colegio-fielding-2027.pdf',
  fileName: 'Guia-Familias-Colegio-Fielding-Bolivia-2027.pdf',
  fileMeta: 'PDF • Guía Institucional 2027',
  bookletTitle: 'Cómo elegir el colegio ideal para tus hijos',
  bookletMotto: 'Una Educación para la Vida',
  coverMedia: MEDIA_ASSETS.guideCover,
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
        id: 'mision-vision-valores',
        label: 'Misión, Visión y Valores',
        description: 'Conciencia ambiental, excelencia, superación y compromiso social.',
        href: '#enfoque-educativo',
        action: 'scroll',
      },
      {
        id: 'historia',
        label: 'Nuestra Historia (6 Años)',
        description: 'Video institucional y trayectoria educativa en Chuquisaca.',
        href: '#video-institucional',
        action: 'scroll',
      },
      {
        id: 'normativa',
        label: 'Gestión y Transparencia SIGED',
        description: 'Alineamiento curricular oficial del SEP Bolivia en Fielding App.',
        href: '#portal',
        action: 'portal',
      },
    ],
  },
  {
    id: 'propuesta-academica',
    label: 'Propuesta Académica',
    subHeading: 'PROPUESTA ACADÉMICA',
    items: [
      {
        id: 'enfoque-steam',
        label: 'Enfoque Educativo STEAM',
        description: 'Aprendizaje Basado en Proyectos, habilidades socioemocionales y tecnología.',
        href: '#enfoque-educativo',
        action: 'scroll',
      },
      {
        id: 'niveles',
        label: 'Niveles Inicial, Primario y Secundario',
        description: 'Formación integral continua con estándares de excelencia.',
        href: '#sobre-nosotros',
        action: 'scroll',
      },
      {
        id: 'clubes-nav',
        label: 'Clubes y Actividades Extracurriculares',
        description: 'Club de Computación, Club de Inglés, Robótica, Brigada Ecológica y Deportes.',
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
    subHeading: 'ADMISIONES 2027',
    items: [
      {
        id: 'preinscripcion-nav',
        label: 'Formulario de Preinscripción 2027',
        description: 'Registra a tu hijo(a) en línea en minutos.',
        href: '#preinscripcion-2027',
        action: 'scroll',
      },
      {
        id: 'requisitos-nav',
        label: 'Requisitos de Admisión 2027',
        description: 'Pasos y documentos para Alumno Nuevo, Traslado y Regular.',
        href: '#requisitos-2027',
        action: 'scroll',
      },
      {
        id: 'agendar-visita',
        label: 'Agendar Visita al Campus',
        description: 'Recorre nuestras instalaciones en Arenales #330, Sucre.',
        href: '#visita',
        action: 'tour',
      },
      {
        id: 'guia-familias',
        label: 'Guía Gratuita para Familias (PDF)',
        description: 'Descarga nuestra guía práctica de elección escolar.',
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
        label: 'Vida Estudiantil, Clubes y Deportes',
        description: 'Reciclo Emprende, basketball, robótica, ping pong y teatro.',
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
    subHeading: 'NOTICIAS Y EVENTOS',
    items: [
      {
        id: 'ultimas-noticias',
        label: 'Noticias Destacadas',
        description: 'Reciclo Emprende 2026, Mateo Pinaya, Robótica y Feria de Matemáticas.',
        href: '#noticias-eventos',
        action: 'scroll',
      },
      {
        id: 'archivo-noticias',
        label: 'Ver Todas las Publicaciones',
        description: 'Explora el archivo completo de noticias y eventos.',
        href: '#noticias-eventos',
        action: 'news-all',
      },
      {
        id: 'video-inst',
        label: 'Video Institucional',
        description: 'Recorrido audiovisual por la comunidad Fielding Bolivia.',
        href: '#video-institucional',
        action: 'scroll',
      },
    ],
  },
];

export const QUICK_LINKS: QuickLinkItem[] = [
  {
    id: 'ql-preinscripcion',
    label: 'Preinscripción Gestión 2027',
    badge: 'ABIERTA',
    href: '#preinscripcion-2027',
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
    id: 'ql-requisitos',
    label: 'Requisitos de Admisión 2027',
    href: '#requisitos-2027',
    action: 'scroll',
  },
  {
    id: 'ql-noticias',
    label: 'Últimas Noticias y Eventos',
    href: '#noticias-eventos',
    action: 'scroll',
  },
  {
    id: 'ql-guia',
    label: 'Guía para Familias (PDF)',
    href: '#guia-gratuita',
    action: 'scroll',
  },
  {
    id: 'ql-contacto',
    label: 'Contacto (Arenales #330)',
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
