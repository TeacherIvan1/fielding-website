export type MediaCategory = 'hero' | 'editorial' | 'news' | 'guides' | 'brand' | 'levels';

export interface MediaAssetRef {
  id: string;
  src: string;
  refPath: string;
  alt: string;
  category: MediaCategory;
  aspectRatio: '16:9' | '16:10' | '4:3' | '3:4' | '1:1' | 'auto';
  origin: 'real-2026' | 'vector-svg';
  objectPosition?: string;
  credit?: string;
}

export type SocialPlatform = 'facebook' | 'instagram' | 'tiktok';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  handle: string;
  url: string;
  ariaLabel: string;
}

export interface OfficialExternalLink {
  id: string;
  label: string;
  url: string;
}

export interface HeroSlide {
  id: string;
  indexNumber: number;
  eyebrow: string;
  title: string;
  motto?: string;
  subtitle: string;
  ctaLabel: string;
  ctaAction: 'about' | 'life' | 'news' | 'admissions' | 'whatsapp';
  media: MediaAssetRef;
}

export interface PillarCard {
  id: string;
  category: string;
  leadText: string;
  featuredTitle: string;
  description: string;
  targetSectionId: string;
  actionType?: 'scroll' | 'whatsapp' | 'portal';
  media: MediaAssetRef;
}

export interface AcademicLevel {
  id: 'inicial-1' | 'inicial-2' | 'primaria' | 'secundaria';
  order: string;
  stageLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  media: MediaAssetRef;
}

export interface CourseOptionGroup {
  groupLabel: string;
  options: string[];
}

export interface EducationalPillar {
  id: string;
  title: string;
  description: string;
  icon: 'projects' | 'social' | 'tech';
}

export interface ExtracurricularClub {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: 'code' | 'language' | 'robotics' | 'eco' | 'sports';
}

export interface AdmissionStep {
  stepNumber: number;
  title: string;
  description: string;
  documents?: string[];
  icon: 'form' | 'docs' | 'payment' | 'interview';
}

export type AdmissionTrackId = 'regular' | 'nuevo' | 'traslado';

export interface AdmissionTrack {
  id: AdmissionTrackId;
  label: string;
  badge: string;
  summary: string;
  steps: AdmissionStep[];
}

export type NewsEventKind = 'NOTICIA' | 'EVENTO';

export interface NewsEventItem {
  id: string;
  kind: NewsEventKind;
  month: string;
  day: string;
  year: string;
  title: string;
  excerpt: string;
  fullStory: string[];
  location: string;
  highlights: string[];
  media: MediaAssetRef;
}

export interface DownloadableGuide {
  id: string;
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  titleEnd: string;
  lead: string;
  bulletPoints: string[];
  ctaLabel: string;
  fileUrl: string;
  fileName: string;
  fileMeta: string;
  bookletTitle: string;
  bookletMotto: string;
  coverMedia: MediaAssetRef;
}

export interface NavSubItem {
  id: string;
  label: string;
  description: string;
  href: string;
  action?: 'scroll' | 'whatsapp' | 'portal' | 'guide' | 'news-all';
}

export interface NavSection {
  id: string;
  label: string;
  subHeading: string;
  items: NavSubItem[];
}

export interface QuickLinkItem {
  id: string;
  label: string;
  badge?: string;
  href: string;
  external?: boolean;
  action?: 'scroll' | 'whatsapp' | 'portal' | 'guide';
}

export interface InstitutionalCarouselSlide {
  id: string;
  eventLabel: string;
  category: string;
  dateLabel: string;
  title: string;
  caption: string;
  media: MediaAssetRef;
}

export interface FieldingAppRole {
  id: 'admin' | 'staff' | 'teacher' | 'parent' | 'student';
  title: string;
  subtitle: string;
  badge: string;
  demoUser: string;
}

export interface SearchableEntry {
  id: string;
  title: string;
  category: string;
  snippet: string;
  targetId?: string;
  action?: 'scroll' | 'whatsapp' | 'portal' | 'guide' | 'article';
  articleId?: string;
}
