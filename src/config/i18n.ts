import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import {
  DEFAULT_LANGUAGE,
  STORAGE_KEYS,
  SUPPORTED_LANGUAGES,
  type SupportedLanguage,
} from '@/constants';
import enCommon from '@/locales/en/common.json';
import taCommon from '@/locales/ta/common.json';
import { storageService } from '@/services/storage/localStorage';

function isSupportedLanguage(value: string | null | undefined): value is SupportedLanguage {
  return SUPPORTED_LANGUAGES.includes(value as SupportedLanguage);
}

function getInitialLanguage(): SupportedLanguage {
  const stored = storageService.getItem(STORAGE_KEYS.language);
  if (isSupportedLanguage(stored)) {
    return stored;
  }

  const envLang = import.meta.env.VITE_DEFAULT_LANG;
  if (isSupportedLanguage(envLang)) {
    return envLang;
  }

  return DEFAULT_LANGUAGE;
}

function applyDocumentLanguage(lang: string): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

const initialLanguage = getInitialLanguage();

void i18n.use(initReactI18next).init({
  resources: {
    en: { common: enCommon },
    ta: { common: taCommon },
  },
  lng: initialLanguage,
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: SUPPORTED_LANGUAGES,
  defaultNS: 'common',
  ns: ['common'],
  interpolation: {
    escapeValue: false,
  },
});

applyDocumentLanguage(initialLanguage);

i18n.on('languageChanged', (lng: string) => {
  const normalized = isSupportedLanguage(lng) ? lng : DEFAULT_LANGUAGE;
  storageService.setItem(STORAGE_KEYS.language, normalized);
  applyDocumentLanguage(normalized);
});

export default i18n;
