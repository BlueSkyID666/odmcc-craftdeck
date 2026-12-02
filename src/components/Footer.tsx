import { Github } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { Translations } from '../i18n/translations';

interface FooterProps {
  t: Translations;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-stone-200/80 bg-white/60 dark:border-zinc-800/80 dark:bg-zinc-950/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="max-w-md">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="grid h-6 w-6 grid-cols-2 gap-[2px] rounded-md bg-zinc-900 p-[4px] dark:bg-zinc-100"
            >
              <span className="rounded-[1.5px] bg-blue-500" />
              <span className="rounded-[1.5px] bg-emerald-500" />
              <span className="rounded-[1.5px] bg-orange-500" />
              <span className="rounded-[1.5px] bg-rose-500" />
            </span>
            <span className="text-sm font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              {SITE_CONFIG.name}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-stone-500 dark:text-zinc-400">
            {t.footerTagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-stone-600 dark:text-zinc-400">
          <a
            href={SITE_CONFIG.submitIssueUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            {t.footerSubmit}
          </a>
          <a
            href={SITE_CONFIG.contributingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            {t.footerContribute}
          </a>
          <a
            href={SITE_CONFIG.licenseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            {t.footerLicense}
          </a>
          <a
            href={SITE_CONFIG.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-900 transition-colors hover:text-blue-600 dark:text-zinc-200 dark:hover:text-blue-400"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      <div className="border-t border-stone-200/60 dark:border-zinc-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-[11px] text-stone-400 sm:px-6 lg:px-8 dark:text-zinc-500">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.name}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span>{t.footerBuiltFor}</span>
            <a
              href={SITE_CONFIG.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono font-semibold text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
            >
              <Github className="h-3 w-3" />
              <span>{SITE_CONFIG.developerHandle}</span>
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
