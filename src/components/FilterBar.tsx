import { useState } from 'react';
import {
  ArrowDownAZ,
  Bookmark,
  Check,
  Link2,
  RotateCcw,
  Sparkles,
  Star,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import type { Translations } from '../i18n/translations';
import type { CategoryId, Locale, ResourceKind, SortMode } from '../types/tool';

const KIND_OPTIONS: ResourceKind[] = ['skill', 'app', 'library', 'workflow', 'assets'];

interface FilterBarProps {
  locale: Locale;
  t: Translations;
  category: CategoryId | 'all';
  subcategory: string | 'all';
  kind: ResourceKind | 'all';
  savedOnly: boolean;
  sort: SortMode;
  categoryCounts: Record<CategoryId | 'all', number>;
  kindCounts: Record<ResourceKind, number>;
  bookmarkCount: number;
  shownCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onCategoryChange: (cat: CategoryId | 'all') => void;
  onSubcategoryChange: (sub: string | 'all') => void;
  onKindChange: (kind: ResourceKind | 'all') => void;
  onToggleSavedOnly: () => void;
  onSortChange: (sort: SortMode) => void;
  onResetFilters: () => void;
}

export function FilterBar({
  locale,
  t,
  category,
  subcategory,
  kind,
  savedOnly,
  sort,
  categoryCounts,
  kindCounts,
  bookmarkCount,
  shownCount,
  totalCount,
  hasActiveFilters,
  onCategoryChange,
  onSubcategoryChange,
  onKindChange,
  onToggleSavedOnly,
  onSortChange,
  onResetFilters,
}: FilterBarProps) {
  const [copied, setCopied] = useState(false);

  const activeCategoryMeta = category === 'all' ? null : CATEGORY_MAP[category];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section aria-label="Filters" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
      {/* Row 1: Primary 4 Categories + Saved */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Categories"
          className="no-scrollbar flex max-w-full items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={category === 'all' && !savedOnly}
            onClick={() => onCategoryChange('all')}
            className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
              category === 'all' && !savedOnly
                ? 'border-zinc-900 bg-zinc-900 text-white shadow-xs dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-100/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80'
            }`}
          >
            <span>{t.allCategories}</span>
            <span
              className={`font-mono text-xs ${
                category === 'all' && !savedOnly
                  ? 'text-zinc-300 dark:text-zinc-600'
                  : 'text-stone-400 dark:text-zinc-500'
              }`}
            >
              {categoryCounts.all}
            </span>
          </button>

          {CATEGORIES.map((cat) => {
            const isSelected = category === cat.id && !savedOnly;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onCategoryChange(cat.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
                  isSelected
                    ? 'border-zinc-900 bg-zinc-900 text-white shadow-xs dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                    : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-100/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: cat.accentHex }}
                />
                <span>{cat.label[locale]}</span>
                <span
                  className={`font-mono text-xs ${
                    isSelected
                      ? 'text-zinc-300 dark:text-zinc-600'
                      : 'text-stone-400 dark:text-zinc-500'
                  }`}
                >
                  {categoryCounts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Saved / Bookmarks toggle */}
        <button
          type="button"
          onClick={onToggleSavedOnly}
          aria-pressed={savedOnly}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
            savedOnly
              ? 'border-amber-500/60 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-950/50 dark:text-amber-300'
              : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-100/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${savedOnly ? 'fill-current' : ''}`} />
          <span>{t.savedOnly}</span>
          {bookmarkCount > 0 && (
            <span className="font-mono text-xs opacity-75">{bookmarkCount}</span>
          )}
        </button>
      </div>

      {/* Conditional Subcategories (shown only when a single category is active) */}
      {activeCategoryMeta && (
        <div className="mt-4 rounded-xl border border-stone-200/80 bg-white/80 p-3 dark:border-zinc-800/80 dark:bg-zinc-900/50">
          <p className="mb-2.5 text-xs text-stone-500 dark:text-zinc-400">
            {activeCategoryMeta.tagline[locale]}
          </p>
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto sm:flex-wrap">
            <button
              type="button"
              onClick={() => onSubcategoryChange('all')}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                subcategory === 'all'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200/80 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
              }`}
            >
              {t.allSubcategories}
            </button>
            {activeCategoryMeta.subcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => onSubcategoryChange(sub.id)}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  subcategory === sub.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200/80 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                }`}
              >
                {sub.label[locale]}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Row 2: Resource Kind filter + Sort (Stars / Featured / A-Z) + Results count */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/80 pb-4 dark:border-zinc-800/80">
        <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => onKindChange('all')}
            className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              kind === 'all'
                ? 'bg-stone-200/90 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                : 'text-stone-500 hover:bg-stone-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-100'
            }`}
          >
            {t.allKinds}
          </button>
          {KIND_OPTIONS.map((itemKind) => (
            <button
              key={itemKind}
              type="button"
              onClick={() => onKindChange(kind === itemKind ? 'all' : itemKind)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                kind === itemKind
                  ? 'bg-stone-200/90 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-stone-500 hover:bg-stone-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-100'
              }`}
            >
              <span>{t.kinds[itemKind]}</span>
              <span className="font-mono text-[11px] opacity-65">{kindCounts[itemKind]}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5 text-xs">
          <span className="font-mono text-stone-500 dark:text-zinc-400">
            {t.resultsCount(shownCount, totalCount)}
          </span>

          {hasActiveFilters && (
            <>
              <button
                type="button"
                onClick={handleCopyLink}
                title={t.copyLink}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-stone-500 transition-colors hover:bg-stone-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-400">{t.copied}</span>
                  </>
                ) : (
                  <Link2 className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-stone-500 transition-colors hover:bg-stone-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <RotateCcw className="h-3 w-3" />
                <span className="hidden sm:inline">{t.resetFilters}</span>
              </button>
            </>
          )}

          {/* Sort toggle: Stars | Featured | A-Z */}
          <div className="inline-flex items-center rounded-lg border border-stone-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => onSortChange('stars')}
              aria-pressed={sort === 'stars'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors ${
                sort === 'stars'
                  ? 'bg-stone-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-stone-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              <Star className="h-3 w-3" />
              <span className="hidden sm:inline">{t.sortStars}</span>
            </button>
            <button
              type="button"
              onClick={() => onSortChange('featured')}
              aria-pressed={sort === 'featured'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors ${
                sort === 'featured'
                  ? 'bg-stone-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-stone-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              <span className="hidden sm:inline">{t.sortFeatured}</span>
            </button>
            <button
              type="button"
              onClick={() => onSortChange('az')}
              aria-pressed={sort === 'az'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors ${
                sort === 'az'
                  ? 'bg-stone-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-stone-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              <ArrowDownAZ className="h-3 w-3" />
              <span>{t.sortAZ}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
