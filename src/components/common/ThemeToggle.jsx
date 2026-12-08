import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle() {
  const { t } = useTranslation();
  const { theme, resolvedTheme, cycleTheme } = useTheme();

  const isDark = resolvedTheme === 'dark';
  const modeLabel = t(`theme.${theme}`);
  const tooltip = t('theme.tooltip', { mode: modeLabel });

  return (
    <button
      type="button"
      onClick={cycleTheme}
      title={tooltip}
      aria-label={tooltip}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-card text-ink transition-colors duration-200 hover:border-ink/40 hover:bg-surface-secondary cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
    >
      {isDark ? (
        <Moon className="h-4 w-4 text-ink transition-transform duration-200" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 text-ink transition-transform duration-200" aria-hidden="true" />
      )}
    </button>
  );
}

export function MobileThemeSelector() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();

  const options = ['light', 'dark', 'system'];

  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-medium text-ink-muted">{t('theme.label')}</span>
      <div
        className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-secondary p-0.5 text-xs font-medium"
        role="group"
        aria-label={t('theme.label')}
      >
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setTheme(option)}
            className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
              theme === option
                ? 'bg-btn-primary text-btn-primary-ink font-semibold'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {t(`theme.${option}`)}
          </button>
        ))}
      </div>
    </div>
  );
}
