export type CategoryId = 'ai' | 'web' | 'graphic-design' | 'video-editing';

export type ResourceKind = 'skill' | 'app' | 'library' | 'workflow' | 'assets';

export type Locale = 'tr' | 'en';

export type SortMode = 'stars' | 'featured' | 'az';

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface SubcategoryMeta {
  id: string;
  label: LocalizedText;
}

export interface CategoryMeta {
  id: CategoryId;
  label: LocalizedText;
  shortLabel: LocalizedText;
  tagline: LocalizedText;
  accentHex: string;
  subcategories: SubcategoryMeta[];
}

export interface ToolItem {
  id: string;
  name: string;
  url: string;
  githubUrl: string;
  stars: number;
  license: string;
  category: CategoryId;
  subcategory: string;
  kind: ResourceKind;
  description: LocalizedText;
  tags: string[];
  featured?: boolean;
}
