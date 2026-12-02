import { Bookmark, RotateCcw, SearchX } from 'lucide-react';
import { ToolCard } from './ToolCard';
import type { Translations } from '../i18n/translations';
import type { Locale, ToolItem } from '../types/tool';

interface ToolGridProps {
  tools: ToolItem[];
  locale: Locale;
  t: Translations;
  savedOnly: boolean;
  bookmarks: Set<string>;
  onToggleBookmark: (id: string) => void;
  onTagClick: (tag: string) => void;
  onResetFilters: () => void;
}

export function ToolGrid({
  tools,
  locale,
  t,
  savedOnly,
  bookmarks,
  onToggleBookmark,
  onTagClick,
  onResetFilters,
}: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-stone-100 text-stone-500 dark:bg-zinc-800 dark:text-zinc-400">
            {savedOnly ? <Bookmark className="h-5 w-5" /> : <SearchX className="h-5 w-5" />}
          </div>
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
            {savedOnly ? t.emptySavedTitle : t.emptyTitle}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-500 dark:text-zinc-400">
            {savedOnly ? t.emptySavedDescription : t.emptyDescription}
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.resetFilters}</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Tools"
      className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-8 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            locale={locale}
            t={t}
            isBookmarked={bookmarks.has(tool.id)}
            onToggleBookmark={onToggleBookmark}
            onTagClick={onTagClick}
          />
        ))}
      </div>
    </section>
  );
}
