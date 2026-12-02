import { useState } from 'react';
import { ArrowUpRight, Bookmark, Github, Star } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { formatStars } from '../data/tools';
import type { Translations } from '../i18n/translations';
import type { Locale, ResourceKind, ToolItem } from '../types/tool';

interface ToolCardProps {
  tool: ToolItem;
  locale: Locale;
  t: Translations;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onTagClick: (tag: string) => void;
}

const KIND_BADGE_STYLES: Record<ResourceKind, string> = {
  skill:
    'border-blue-200/80 bg-blue-50 text-blue-800 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300',
  app: 'border-emerald-200/80 bg-emerald-50 text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300',
  library:
    'border-stone-200 bg-stone-100 text-stone-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
  workflow:
    'border-teal-200/80 bg-teal-50 text-teal-800 dark:border-teal-900/70 dark:bg-teal-950/50 dark:text-teal-300',
  assets:
    'border-orange-200/80 bg-orange-50 text-orange-800 dark:border-orange-900/70 dark:bg-orange-950/50 dark:text-orange-300',
};

function getRepoSlug(githubUrl: string): string {
  try {
    return new URL(githubUrl).pathname.replace(/^\/|\/$/g, '');
  } catch {
    return '';
  }
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function ToolCard({
  tool,
  locale,
  t,
  isBookmarked,
  onToggleBookmark,
  onTagClick,
}: ToolCardProps) {
  const [faviconFailed, setFaviconFailed] = useState(false);
  const category = CATEGORY_MAP[tool.category];
  const repoSlug = getRepoSlug(tool.githubUrl);
  const hostname = getHostname(tool.url);
  const isGithubHomepage = hostname === 'github.com';
  const faviconUrl =
    !isGithubHomepage && hostname
      ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=64`
      : '';
  const initial = tool.name.charAt(0).toUpperCase();

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md hover:shadow-stone-900/5 dark:border-zinc-800/90 dark:bg-zinc-900/85 dark:hover:border-zinc-700 dark:hover:shadow-black/30">
      <div>
        {/* Card header: icon + title/slug + stars & bookmark */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-stone-200/80 bg-stone-50 dark:border-zinc-800 dark:bg-zinc-950">
              {!faviconFailed && faviconUrl ? (
                <img
                  src={faviconUrl}
                  alt=""
                  width={24}
                  height={24}
                  loading="lazy"
                  decoding="async"
                  onError={() => setFaviconFailed(true)}
                  className="h-6 w-6 rounded-sm object-contain"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-full w-full items-center justify-center text-sm font-bold text-white"
                  style={{ backgroundColor: category.accentHex }}
                >
                  {initial}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <a
                  href={tool.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-[15px] font-bold text-zinc-900 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-50 dark:hover:text-blue-400"
                >
                  {tool.name}
                </a>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-stone-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:text-zinc-500 dark:group-hover:text-zinc-100"
                />
              </div>
              <p className="truncate font-mono text-[11px] text-stone-400 dark:text-zinc-500">
                {repoSlug}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <a
              href={tool.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`${tool.stars.toLocaleString()} ${t.starsLabel}`}
              aria-label={`${tool.name}: ${formatStars(tool.stars)} ${t.starsLabel}`}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-amber-200/80 bg-amber-50/70 px-2 font-mono text-[11.5px] font-semibold text-amber-800 transition-colors hover:border-amber-300 hover:bg-amber-100/80 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300 dark:hover:border-amber-800"
            >
              <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
              <span>{formatStars(tool.stars)}</span>
            </a>

            <button
              type="button"
              onClick={() => onToggleBookmark(tool.id)}
              aria-pressed={isBookmarked}
              aria-label={
                isBookmarked
                  ? `${tool.name}: ${t.removeBookmark}`
                  : `${tool.name}: ${t.saveBookmark}`
              }
              title={isBookmarked ? t.removeBookmark : t.saveBookmark}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isBookmarked
                  ? 'bg-amber-50 text-amber-600 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-400 dark:hover:bg-amber-950'
                  : 'text-stone-400 hover:bg-stone-100 hover:text-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Category + Resource Kind + License badges */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-stone-200/80 bg-stone-50 px-2 py-0.5 text-[11px] font-semibold text-stone-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: category.accentHex }}
            />
            {category.shortLabel[locale]}
          </span>
          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${KIND_BADGE_STYLES[tool.kind]}`}
          >
            {t.kinds[tool.kind]}
          </span>
          <span className="inline-flex items-center rounded-md border border-stone-200/70 bg-transparent px-1.5 py-0.5 font-mono text-[10.5px] text-stone-500 dark:border-zinc-800 dark:text-zinc-400">
            {tool.license}
          </span>
        </div>

        {/* Description */}
        <p className="mt-3 line-clamp-3 text-[13.5px] leading-relaxed text-stone-600 dark:text-zinc-400">
          {tool.description[locale]}
        </p>
      </div>

      {/* Footer: clickable tags + GitHub / Website links */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-stone-100 pt-3.5 dark:border-zinc-800/80">
        <div className="flex min-w-0 flex-wrap gap-1">
          {tool.tags.slice(0, 3).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onTagClick(tag)}
              className="rounded-md bg-stone-100/90 px-1.5 py-0.5 font-mono text-[11px] text-stone-500 transition-colors hover:bg-stone-200 hover:text-zinc-900 dark:bg-zinc-800/80 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
            >
              #{tag}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2.5 text-xs font-semibold">
          {!isGithubHomepage && (
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {t.openSite}
            </a>
          )}
          <a
            href={tool.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-zinc-900 transition-colors hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
          >
            <Github className="h-3.5 w-3.5" />
            <span>{t.openRepo}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
