#!/usr/bin/env node
/**
 * CraftDeck Repository Health & Sync Utility
 *
 * Checks every curated GitHub repository across src/data/tools/*.ts:
 *  - Detects renamed / moved repositories and rewrites canonical githubUrl (with --write)
 *  - Refreshes GitHub star counts (with --write)
 *  - Flags deleted / private (404) or archived repositories in a Markdown report
 *
 * Usage:
 *   node scripts/sync-github.mjs                     # Read-only health check
 *   node scripts/sync-github.mjs --write             # Update moved URLs & stars in place
 *   node scripts/sync-github.mjs --limit=10          # Quick smoke test on first 10 repos
 *   node scripts/sync-github.mjs --report=health.md  # Write Markdown summary report
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TOOLS_DIR = path.resolve(__dirname, '../src/data/tools');
const DATA_FILES = ['ai.ts', 'web.ts', 'graphic-design.ts', 'video-editing.ts'];

const args = process.argv.slice(2);
const SHOULD_WRITE = args.includes('--write');
const limitArg = args.find((a) => a.startsWith('--limit='));
const LIMIT = limitArg ? Number(limitArg.split('=')[1]) : Infinity;
const reportArg = args.find((a) => a.startsWith('--report='));
const REPORT_PATH = reportArg ? reportArg.split('=')[1] : null;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'craftdeck-repo-sync',
  ...(GITHUB_TOKEN ? { Authorization: `Bearer ${GITHUB_TOKEN}` } : {}),
};

const ENTRY_REGEX =
  /(\{\s*\n\s*id:\s*'([^']+)',[\s\S]*?\n\s*url:\s*'([^']+)',\s*\n\s*githubUrl:\s*'https:\/\/github\.com\/([^']+)',\s*\n\s*stars:\s*(\d+),)/g;

async function fetchRepoMetadata(slug) {
  const apiUrl = `https://api.github.com/repos/${slug}`;
  const res = await fetch(apiUrl, { headers, redirect: 'follow' });

  if (res.status === 404 || res.status === 410) {
    return { status: 'missing', httpStatus: res.status };
  }

  if (res.status === 403 || res.status === 429) {
    return { status: 'rate_limited', httpStatus: res.status };
  }

  if (!res.ok) {
    return { status: 'error', httpStatus: res.status };
  }

  const data = await res.json();
  return {
    status: 'ok',
    canonicalUrl: data.html_url,
    canonicalSlug: data.full_name,
    stars: typeof data.stargazers_count === 'number' ? data.stargazers_count : null,
    archived: Boolean(data.archived),
    disabled: Boolean(data.disabled),
  };
}

function roundStars(count) {
  if (count >= 10000) return Math.round(count / 1000) * 1000;
  if (count >= 1000) return Math.round(count / 100) * 100;
  return count;
}

async function main() {
  const moved = [];
  const starUpdates = [];
  const broken = [];
  const archived = [];
  const rateLimited = [];

  let checked = 0;

  for (const filename of DATA_FILES) {
    if (checked >= LIMIT) break;
    const filePath = path.join(TOOLS_DIR, filename);
    let content = await fs.readFile(filePath, 'utf8');
    let fileChanged = false;

    const matches = [...content.matchAll(ENTRY_REGEX)];

    for (const match of matches) {
      if (checked >= LIMIT) break;
      const [fullBlock, , id, currentUrl, rawSlug, rawStars] = match;
      const slug = rawSlug.replace(/\/+$/, '');
      const currentStars = Number(rawStars);
      checked += 1;

      let meta;
      try {
        meta = await fetchRepoMetadata(slug);
      } catch (err) {
        broken.push({ file: filename, id, slug, reason: `Network error: ${err.message}` });
        continue;
      }

      if (meta.status === 'rate_limited') {
        rateLimited.push({ file: filename, id, slug });
        continue;
      }

      if (meta.status === 'missing') {
        broken.push({
          file: filename,
          id,
          slug,
          reason: `HTTP ${meta.httpStatus} (deleted or made private)`,
        });
        continue;
      }

      if (meta.status !== 'ok') {
        broken.push({ file: filename, id, slug, reason: `HTTP ${meta.httpStatus}` });
        continue;
      }

      if (meta.archived || meta.disabled) {
        archived.push({
          file: filename,
          id,
          slug: meta.canonicalSlug,
          reason: meta.disabled ? 'Repository disabled' : 'Repository archived (read-only)',
        });
      }

      let updatedBlock = fullBlock;
      const oldGithubUrl = `https://github.com/${slug}`;

      if (meta.canonicalUrl && meta.canonicalUrl.toLowerCase() !== oldGithubUrl.toLowerCase()) {
        moved.push({
          file: filename,
          id,
          from: oldGithubUrl,
          to: meta.canonicalUrl,
        });
        updatedBlock = updatedBlock.replace(
          `githubUrl: '${oldGithubUrl}'`,
          `githubUrl: '${meta.canonicalUrl}'`,
        );
        if (currentUrl.toLowerCase() === oldGithubUrl.toLowerCase()) {
          updatedBlock = updatedBlock.replace(
            `url: '${currentUrl}'`,
            `url: '${meta.canonicalUrl}'`,
          );
        }
      }

      if (typeof meta.stars === 'number') {
        const nextStars = roundStars(meta.stars);
        if (nextStars !== currentStars && nextStars > 0) {
          starUpdates.push({
            file: filename,
            id,
            slug: meta.canonicalSlug,
            from: currentStars,
            to: nextStars,
          });
          updatedBlock = updatedBlock.replace(
            `stars: ${currentStars},`,
            `stars: ${nextStars},`,
          );
        }
      }

      if (updatedBlock !== fullBlock) {
        content = content.replace(fullBlock, updatedBlock);
        fileChanged = true;
      }
    }

    if (SHOULD_WRITE && fileChanged) {
      await fs.writeFile(filePath, content, 'utf8');
    }
  }

  console.log(`\nChecked ${checked} repositories (${SHOULD_WRITE ? 'WRITE' : 'DRY-RUN'} mode):`);
  console.log(`  Moved / renamed : ${moved.length}`);
  console.log(`  Star updates    : ${starUpdates.length}`);
  console.log(`  Archived        : ${archived.length}`);
  console.log(`  Broken (404)    : ${broken.length}`);
  if (rateLimited.length > 0) {
    console.log(
      `  Rate-limited    : ${rateLimited.length} (set GITHUB_TOKEN for 5,000 req/hr)`,
    );
  }

  if (moved.length > 0) {
    console.log('\nMoved repositories:');
    for (const m of moved) console.log(`  - [${m.file}] ${m.id}: ${m.from} -> ${m.to}`);
  }

  if (archived.length > 0) {
    console.log('\nArchived repositories:');
    for (const a of archived) console.log(`  - [${a.file}] ${a.id} (${a.slug}): ${a.reason}`);
  }

  if (broken.length > 0) {
    console.log('\nBroken repositories:');
    for (const b of broken) console.log(`  - [${b.file}] ${b.id} (${b.slug}): ${b.reason}`);
  }

  if (REPORT_PATH) {
    const lines = [
      '# CraftDeck Weekly Repository Health Report',
      '',
      `- Checked repositories: **${checked}**`,
      `- Moved / redirected: **${moved.length}**`,
      `- Star count updates: **${starUpdates.length}**`,
      `- Archived repositories: **${archived.length}**`,
      `- Broken / missing (404): **${broken.length}**`,
      '',
    ];

    if (broken.length > 0) {
      lines.push('## Broken / Removed Repositories (Action Required)', '');
      for (const b of broken) {
        lines.push(`- \`${b.id}\` (\`src/data/tools/${b.file}\`): https://github.com/${b.slug} — ${b.reason}`);
      }
      lines.push('');
    }

    if (archived.length > 0) {
      lines.push('## Archived Repositories (Review Needed)', '');
      for (const a of archived) {
        lines.push(`- \`${a.id}\` (\`src/data/tools/${a.file}\`): https://github.com/${a.slug} — ${a.reason}`);
      }
      lines.push('');
    }

    if (moved.length > 0) {
      lines.push('## Auto-Updated Redirected URLs', '');
      for (const m of moved) {
        lines.push(`- \`${m.id}\`: ${m.from} → ${m.to}`);
      }
      lines.push('');
    }

    await fs.writeFile(REPORT_PATH, lines.join('\n'), 'utf8');
  }

  if (broken.length > 0 && !REPORT_PATH) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
