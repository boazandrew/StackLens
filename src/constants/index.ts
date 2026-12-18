export const STORAGE_KEYS = {
  language: 'stacklens:language',
  theme: 'stacklens:theme',
  sidebarCollapsed: 'stacklens:sidebar-collapsed',
} as const;

export const SUPPORTED_LANGUAGES = ['en', 'ta'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: SupportedLanguage = 'en';

export const ROUTES = {
  home: '/',
  modules: '/modules',
  moduleDetail: '/modules/:moduleId',
  lesson: '/learn/:moduleId/:lessonId',
  about: '/about',
  notFound: '/404',
} as const;

export function buildModulePath(moduleId: string): string {
  return `/modules/${moduleId}`;
}

export function buildLessonPath(moduleId: string, lessonId: string): string {
  return `/learn/${moduleId}/${lessonId}`;
}
