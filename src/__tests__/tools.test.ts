import { describe, expect, it } from 'vitest';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { ALL_TOOLS, filterTools, formatStars } from '../data/tools';

describe('CraftDeck open-source dataset integrity', () => {
  it('contains curated open-source projects across all 4 core categories', () => {
    expect(ALL_TOOLS.length).toBeGreaterThanOrEqual(280);

    for (const cat of CATEGORIES) {
      const count = ALL_TOOLS.filter((t) => t.category === cat.id).length;
      expect(count, `Category ${cat.id} should have at least 60 repos`).toBeGreaterThanOrEqual(60);
    }

    const skills = ALL_TOOLS.filter((t) => t.kind === 'skill');
    expect(skills.length).toBeGreaterThanOrEqual(60);
  });

  it('has unique IDs and unique GitHub repository URLs', () => {
    const ids = new Set<string>();
    const repos = new Set<string>();

    for (const tool of ALL_TOOLS) {
      expect(ids.has(tool.id), `Duplicate id: ${tool.id}`).toBe(false);
      ids.add(tool.id);

      const normalizedRepo = tool.githubUrl.replace(/\/+$/, '').toLowerCase();
      expect(repos.has(normalizedRepo), `Duplicate githubUrl: ${tool.githubUrl}`).toBe(false);
      repos.add(normalizedRepo);
    }
  });

  it('enforces valid GitHub repos, stars, licenses, subcategories, and bilingual descriptions', () => {
    const validKinds = new Set(['skill', 'app', 'library', 'workflow', 'assets']);

    for (const tool of ALL_TOOLS) {
      expect(tool.id).toMatch(/^[a-z0-9-]+$/);
      expect(tool.name.trim().length).toBeGreaterThan(0);
      expect(tool.url.startsWith('https://'), `Invalid URL for ${tool.id}: ${tool.url}`).toBe(true);
      expect(
        tool.githubUrl.startsWith('https://github.com/'),
        `Every resource must have a public GitHub repo: ${tool.id}`,
      ).toBe(true);
      expect(tool.stars, `Missing star count for ${tool.id}`).toBeGreaterThan(0);
      expect(tool.license.trim().length, `Missing license for ${tool.id}`).toBeGreaterThan(0);

      const category = CATEGORY_MAP[tool.category];
      expect(category, `Unknown category for ${tool.id}`).toBeDefined();

      const validSubs = new Set(category.subcategories.map((s) => s.id));
      expect(
        validSubs.has(tool.subcategory),
        `Invalid subcategory "${tool.subcategory}" for ${tool.id}`,
      ).toBe(true);

      expect(validKinds.has(tool.kind)).toBe(true);
      expect(tool.description.tr.trim().length).toBeGreaterThanOrEqual(20);
      expect(tool.description.en.trim().length).toBeGreaterThanOrEqual(20);
      expect(tool.tags.length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('formatStars & filterTools', () => {
  const baseCriteria = {
    category: 'all' as const,
    subcategory: 'all' as const,
    kind: 'all' as const,
    query: '',
    savedOnly: false,
    bookmarks: new Set<string>(),
    sort: 'stars' as const,
  };

  it('formats star counts cleanly', () => {
    expect(formatStars(487000)).toBe('487k');
    expect(formatStars(26000)).toBe('26k');
    expect(formatStars(8600)).toBe('8.6k');
    expect(formatStars(950)).toBe('950');
  });

  it('sorts by most stars by default', () => {
    const results = filterTools(ALL_TOOLS, baseCriteria);
    for (let i = 1; i < results.length; i += 1) {
      expect(results[i - 1].stars).toBeGreaterThanOrEqual(results[i].stars);
    }
  });

  it('filters Agent Skills & MCP across all categories', () => {
    const skills = filterTools(ALL_TOOLS, {
      ...baseCriteria,
      kind: 'skill',
    });

    expect(skills.length).toBeGreaterThanOrEqual(7);
    expect(skills.every((t) => t.kind === 'skill')).toBe(true);
    expect(skills.some((t) => t.id === 'rea')).toBe(true);
    expect(skills.some((t) => t.id === 'superpowers')).toBe(true);
  });

  it('searches across repo names, licenses, Turkish, and English descriptions', () => {
    const byTurkish = filterTools(ALL_TOOLS, { ...baseCriteria, query: 'altyazı' });
    expect(byTurkish.length).toBeGreaterThan(0);

    const bySkill = filterTools(ALL_TOOLS, { ...baseCriteria, query: 'superpowers' });
    expect(bySkill.some((t) => t.id === 'superpowers')).toBe(true);
  });

  it('filters saved bookmarks only', () => {
    const saved = filterTools(ALL_TOOLS, {
      ...baseCriteria,
      savedOnly: true,
      bookmarks: new Set(['rea', 'penpot']),
    });

    expect(saved.map((t) => t.id)).toEqual(['rea', 'penpot']);
  });

  it('sorts alphabetically when sort is az', () => {
    const sorted = filterTools(ALL_TOOLS, {
      ...baseCriteria,
      category: 'web',
      sort: 'az',
    });

    const names = sorted.map((t) => t.name);
    const expected = [...names].sort((a, b) => a.localeCompare(b, 'en'));
    expect(names).toEqual(expected);
  });
});
