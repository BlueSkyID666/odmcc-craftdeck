import { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface HeroSectionProps {
  query: string;
  totalTools: number;
  t: Translations;
  onQueryChange: (value: string) => void;
}

export function HeroSection({ query, totalTools, t, onQueryChange }: HeroSectionProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTypingTarget =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
        return;
      }

      if (event.key === '/' && !isTypingTarget) {
        event.preventDefault();
        inputRef.current?.focus();
        return;
      }

      if (event.key === 'Escape' && document.activeElement === inputRef.current) {
        if (query) {
          onQueryChange('');
        } else {
          inputRef.current?.blur();
        }
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [query, onQueryChange]);

  return (
    <section className="hero-grid-bg border-b border-stone-200/80 dark:border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/90 px-3 py-1 text-xs font-medium text-stone-600 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400">
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              <span className="h-1.5 w-1.5 rounded-full bg-orange-600" />
              <span className="h-1.5 w-1.5 rounded-full bg-rose-600" />
            </span>
            <span>{t.heroEyebrow}</span>
            <span className="font-mono text-[11px] text-stone-400 dark:text-zinc-500">
              · {totalTools}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-[44px] lg:leading-[1.1] dark:text-zinc-50">
            {t.heroTitle}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-stone-600 sm:text-[17px] dark:text-zinc-400">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Prominent Instant Search Bar */}
        <div className="mt-7 max-w-2xl">
          <div className="relative flex items-center">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 h-4 w-4 text-stone-400 dark:text-zinc-500"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="h-12 w-full rounded-xl border border-stone-300/90 bg-white pl-11 pr-20 text-sm text-zinc-900 shadow-xs transition-all placeholder:text-stone-400 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10 dark:border-zinc-700/90 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-500 dark:focus:ring-blue-500/15 [&::-webkit-search-cancel-button]:hidden"
            />
            <div className="absolute right-3 flex items-center gap-1.5">
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    onQueryChange('');
                    inputRef.current?.focus();
                  }}
                  aria-label={t.searchClear}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-stone-500 transition-colors hover:bg-stone-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <kbd className="hidden items-center gap-0.5 rounded-md border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-stone-500 sm:inline-flex dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
                  ⌘K
                </kbd>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
