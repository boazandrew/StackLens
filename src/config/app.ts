import { ROUTES } from '@/constants';

export interface NavItemConfig {
  id: 'home' | 'modules' | 'lessonPreview' | 'about';
  path: string;
  labelKey: string;
}

export const APP_CONFIG = {
  name: 'StackLens',
  version: '0.1.0',
  navigation: [
    { id: 'home', path: ROUTES.home, labelKey: 'nav.home' },
    { id: 'modules', path: ROUTES.modules, labelKey: 'nav.modules' },
    { id: 'lessonPreview', path: '/learn/client-server/request-response', labelKey: 'nav.lesson' },
    { id: 'about', path: ROUTES.about, labelKey: 'nav.about' },
  ] satisfies NavItemConfig[],
} as const;
