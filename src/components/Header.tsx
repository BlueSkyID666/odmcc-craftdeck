import { Github, Moon, Plus, Sun } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { Translations } from '../i18n/translations';
import type { Locale } from '../types/tool';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  locale: Locale;
  theme: Theme;
  t: Translations;
  onLocaleChange: (locale: Locale) => void;
  onToggleTheme: () => void;
  onResetHome: () => void;
}

export function Header({
  locale,
  theme,
  t,
  onLocaleChange,
  onToggleTheme,
  onResetHome,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-stone-50/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onResetHome}
          className="group flex items-center gap-2.5 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 grid-cols-2 gap-[3px] rounded-lg bg-zinc-900 p-[6px] shadow-xs transition-transform duration-200 group-hover:scale-105 dark:bg-zinc-100"
          >
            <span className="rounded-[2px] bg-blue-500" />
            <span className="rounded-[2px] bg-emerald-500" />
            <span className="rounded-[2px] bg-orange-500" />
            <span className="rounded-[2px] bg-rose-500" />
          </span>
          <span className="text-[17px] font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            {SITE_CONFIG.name}
          </span>
        </button>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* EN / TR segmented switch */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-stone-200 bg-white p-0.5 text-xs font-semibold dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => onLocaleChange('en')}
              aria-pressed={locale === 'en'}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                locale === 'en'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-stone-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange('tr')}
              aria-pressed={locale === 'tr'}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                locale === 'tr'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-stone-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              TR
            </button>
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
            title={theme === 'dark' ? t.switchToLight : t.switchToDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Submit tool */}
          <a
            href={SITE_CONFIG.submitIssueUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition-all hover:bg-zinc-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:inline-flex dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t.submitTool}</span>
          </a>

          {/* GitHub */}
          <a
            href={SITE_CONFIG.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.githubLabel}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 text-xs font-semibold text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            <Github className="h-4 w-4" />
            <span className="hidden md:inline">{t.githubLabel}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
