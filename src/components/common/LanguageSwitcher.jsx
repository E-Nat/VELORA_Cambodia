import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher({ variant = 'light' }) {
  const { i18n } = useTranslation();
  const currentLang = i18n.language === 'km' ? 'km' : 'en';

  const toggleLanguage = (lang) => {
    if (lang !== currentLang) {
      i18n.changeLanguage(lang);
    }
  };

  const isDarkSurface = variant === 'dark';

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border p-0.5 text-xs font-medium ${
        isDarkSurface
          ? 'border-white/20 bg-white/5 text-white'
          : 'border-line bg-surface-secondary text-ink'
      }`}
      role="group"
      aria-label="Language switcher"
    >
      <Globe className="ml-2 h-3.5 w-3.5 text-silver" aria-hidden="true" />
      <button
        type="button"
        onClick={() => toggleLanguage('en')}
        className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
          currentLang === 'en'
            ? isDarkSurface
              ? 'bg-white text-obsidian font-semibold'
              : 'bg-btn-primary text-btn-primary-ink font-semibold'
            : 'opacity-70 hover:opacity-100'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => toggleLanguage('km')}
        className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
          currentLang === 'km'
            ? isDarkSurface
              ? 'bg-white text-obsidian font-semibold'
              : 'bg-btn-primary text-btn-primary-ink font-semibold'
            : 'opacity-70 hover:opacity-100'
        }`}
      >
        ខ្មែរ
      </button>
    </div>
  );
}
