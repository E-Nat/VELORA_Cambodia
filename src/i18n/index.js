import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import km from './locales/km.json';

const LANG_STORAGE_KEY = 'velora_lang';
const LEGACY_LANG_KEY = 'jomney_lang';

const savedLang =
  typeof window !== 'undefined'
    ? localStorage.getItem(LANG_STORAGE_KEY) || localStorage.getItem(LEGACY_LANG_KEY)
    : null;
const initialLang = savedLang === 'km' ? 'km' : 'en';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    km: { translation: km },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLang;
}

i18n.on('languageChanged', (lng) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lng;
  }
  if (typeof window !== 'undefined') {
    localStorage.setItem(LANG_STORAGE_KEY, lng);
  }
});

export default i18n;
