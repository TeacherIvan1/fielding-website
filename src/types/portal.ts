export type MediaCategory = 'hero' | 'editorial' | 'news' | 'guides' | 'brand';

export interface MediaAssetRef {
  id: string;
  src: string;
  refPath: string;
  alt: string;
  category: MediaCategory;
  aspectRatio: '16:9' | '16:10' | '3:4' | '1:1' | 'auto';
  origin: 'generated' | 'enhanced-real' | 'vector-svg';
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
  ctaAction: 'about' | 'campus' | 'news' | 'admissions' | 'tour';
  media: MediaAssetRef;
}

export interface PillarCard {
  id: string;
  category: string;
  leadText: string;
  featuredTitle: string;
  description: string;
  targetSectionId: string;
  actionType?: 'scroll' | 'tour' | 'portal';
  media: MediaAssetRef;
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

export type AdmissionTrackId = 'nuevo' | 'traslado' | 'regular';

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
  action?: 'scroll' | 'tour' | 'portal' | 'guide' | 'news-all';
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
  action?: 'scroll' | 'tour' | 'portal' | 'guide';
}

export interface VideoChapter {
  id: string;
  title: string;
  caption: string;
  durationLabel: string;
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
  action?: 'scroll' | 'tour' | 'portal' | 'guide' | 'article';
  articleId?: string;
}
