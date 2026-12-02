import type { Locale, ResourceKind } from '../types/tool';

export interface Translations {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  searchClear: string;
  allCategories: string;
  allSubcategories: string;
  allKinds: string;
  sortStars: string;
  sortFeatured: string;
  sortAZ: string;
  resultsCount: (shown: number, total: number) => string;
  openRepo: string;
  openSite: string;
  submitTool: string;
  githubLabel: string;
  switchToLight: string;
  switchToDark: string;
  emptyTitle: string;
  emptyDescription: string;
  resetFilters: string;
  kinds: Record<ResourceKind, string>;
  footerTagline: string;
  footerContribute: string;
  footerSubmit: string;
  footerLicense: string;
  footerBuiltFor: string;
  openSourceRepo: string;
  copyLink: string;
  copied: string;
  starsLabel: string;
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  tr: {
    heroEyebrow: '%100 Ücretsiz & Açık Kaynak · GitHub Repoları & Agent Skilleri',
    heroTitle: 'En iyi açık kaynak repolar, araçlar ve ajan skilleri.',
    heroSubtitle:
      'Yapay zeka, web geliştirme, grafik tasarım ve video düzenleme alanlarında yüksek yıldızlı, tamamen ücretsiz ve açık kaynak projeler.',
    searchPlaceholder: 'Repo, skill, etiket veya lisans ara (mcp, ollama, ffmpeg)...',
    searchClear: 'Aramayı temizle',
    allCategories: 'Tümü',
    allSubcategories: 'Tümü',
    allKinds: 'Tüm Türler',
    sortStars: 'En Çok Yıldız',
    sortFeatured: 'Öne Çıkanlar',
    sortAZ: 'A–Z',
    resultsCount: (shown, total) =>
      shown === total ? `${total} açık kaynak proje` : `${total} projeden ${shown} sonuç`,
    openRepo: 'GitHub',
    openSite: 'Site',
    submitTool: 'Repo Öner',
    githubLabel: 'GitHub',
    switchToLight: 'Açık temaya geç',
    switchToDark: 'Koyu temaya geç',
    emptyTitle: 'Eşleşen açık kaynak proje bulunamadı',
    emptyDescription:
      'Arama kelimesini değiştirmeyi veya aktif kategori ve tür filtrelerini sıfırlamayı deneyin.',
    resetFilters: 'Filtreleri sıfırla',
    kinds: {
      skill: 'Agent Skill / MCP',
      app: 'Uygulama / Araç',
      library: 'Kütüphane / CLI',
      workflow: 'İş Akışı / Liste',
      assets: 'İkon & Varlık',
    },
    footerTagline:
      'Yalnızca %100 ücretsiz ve açık kaynak GitHub repoları, araçlar ve ajan skilleri için topluluk kataloğu.',
    footerContribute: 'Katkıda Bulun',
    footerSubmit: 'Yeni Repo Öner',
    footerLicense: 'MIT Lisansı',
    footerBuiltFor: 'Geliştirici:',
    openSourceRepo: 'GitHub reposu',
    copyLink: 'Filtre bağlantısını kopyala',
    copied: 'Kopyalandı',
    starsLabel: 'GitHub yıldızı',
  },
  en: {
    heroEyebrow: '100% Free & Open Source · GitHub Repos & Agent Skills',
    heroTitle: 'High-signal open-source repos, tools & agent skills.',
    heroSubtitle:
      'Battle-tested, strictly free and open-source projects across AI, Web Development, Graphic Design, and Video Editing — zero paid clutter.',
    searchPlaceholder: 'Search repos, skills, tags, or licenses (mcp, ollama, ffmpeg)...',
    searchClear: 'Clear search',
    allCategories: 'All',
    allSubcategories: 'All',
    allKinds: 'All Types',
    sortStars: 'Most Stars',
    sortFeatured: 'Featured',
    sortAZ: 'A–Z',
    resultsCount: (shown, total) =>
      shown === total ? `${total} open-source projects` : `${shown} of ${total} projects`,
    openRepo: 'GitHub',
    openSite: 'Website',
    submitTool: 'Submit Repo',
    githubLabel: 'GitHub',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    emptyTitle: 'No matching open-source projects',
    emptyDescription:
      'Try broadening your search query or clearing active category and resource type filters.',
    resetFilters: 'Reset filters',
    kinds: {
      skill: 'Agent Skill / MCP',
      app: 'App / Tool',
      library: 'Library / CLI',
      workflow: 'Workflow / List',
      assets: 'Icons & Assets',
    },
    footerTagline:
      'A strictly free & open-source directory of top GitHub repositories, tools, and agent skills.',
    footerContribute: 'Contributing',
    footerSubmit: 'Submit a Repo',
    footerLicense: 'MIT License',
    footerBuiltFor: 'Built by',
    openSourceRepo: 'GitHub repository',
    copyLink: 'Copy filtered view link',
    copied: 'Copied',
    starsLabel: 'GitHub stars',
  },
};
