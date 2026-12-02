import { AI_TOOLS } from './ai';
import { WEB_TOOLS } from './web';
import { GRAPHIC_DESIGN_TOOLS } from './graphic-design';
import { VIDEO_EDITING_TOOLS } from './video-editing';
import type { CategoryId, ResourceKind, SortMode, ToolItem } from '../../types/tool';

export const ALL_TOOLS: ToolItem[] = [
  ...AI_TOOLS,
  ...WEB_TOOLS,
  ...GRAPHIC_DESIGN_TOOLS,
  ...VIDEO_EDITING_TOOLS,
];

export function formatStars(stars: number): string {
  if (stars >= 100000) {
    return `${Math.round(stars / 1000)}k`;
  }
  if (stars >= 10000) {
    return `${Math.round(stars / 1000)}k`;
  }
  if (stars >= 1000) {
    return `${(stars / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(stars);
}

export interface FilterCriteria {
  category: CategoryId | 'all';
  subcategory: string | 'all';
  kind: ResourceKind | 'all';
  query: string;
  savedOnly: boolean;
  bookmarks: Set<string>;
  sort: SortMode;
}

export function filterTools(tools: ToolItem[], criteria: FilterCriteria): ToolItem[] {
  const normalizedQuery = criteria.query.trim().toLocaleLowerCase('tr');

  const matched = tools.filter((tool) => {
    if (criteria.savedOnly && !criteria.bookmarks.has(tool.id)) {
      return false;
    }
    if (criteria.category !== 'all' && tool.category !== criteria.category) {
      return false;
    }
    if (criteria.subcategory !== 'all' && tool.subcategory !== criteria.subcategory) {
      return false;
    }
    if (criteria.kind !== 'all' && tool.kind !== criteria.kind) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = [
        tool.name,
        tool.githubUrl,
        tool.license,
        tool.description.tr,
        tool.description.en,
        tool.subcategory,
        tool.kind,
        ...tool.tags,
      ]
        .join(' ')
        .toLocaleLowerCase('tr');

      const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
      if (!tokens.every((token) => haystack.includes(token))) {
        return false;
      }
    }
    return true;
  });

  if (criteria.sort === 'az') {
    return [...matched].sort((a, b) => a.name.localeCompare(b.name, 'en'));
  }

  if (criteria.sort === 'featured') {
    return [...matched].sort((a, b) => {
      const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (featDiff !== 0) return featDiff;
      return b.stars - a.stars;
    });
  }

  // Default: 'stars' (Most Starred GitHub Repos first)
  return [...matched].sort((a, b) => b.stars - a.stars);
}
