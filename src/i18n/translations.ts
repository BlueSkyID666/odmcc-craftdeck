import type { Locale, ResourceKind } from '../types/tool';

export interface Translations {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  searchClear: string;
  allCategories: string;
  allSubcategories: string;
  savedOnly: string;
  allKinds: string;
  sortStars: string;
  sortFeatured: string;
  sortAZ: string;
  resultsCount: (shown: number, total: number) => string;
  openRepo: string;
  openSite: string;
  saveBookmark: string;
  removeBookmark: string;
  submitTool: string;
  githubLabel: string;
  switchToLight: string;
  switchToDark: string;
  emptyTitle: string;
  emptySavedTitle: string;
  emptyDescription: string;
  emptySavedDescription: string;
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
    savedOnly: 'Kaydedilenler',
    allKinds: 'Tüm Türler',
    sortStars: 'En Çok Yıldız',
    sortFeatured: 'Öne Çıkanlar',
    sortAZ: 'A–Z',
    resultsCount: (shown, total) =>
      shown === total ? `${total} açık kaynak proje` : `${total} projeden ${shown} sonuç`,
    openRepo: 'GitHub',
    openSite: 'Site',
    saveBookmark: 'Kaydet',
    removeBookmark: 'Kayıttan çıkar',
    submitTool: 'Repo Öner',
    githubLabel: 'GitHub',
    switchToLight: 'Açık temaya geç',
    switchToDark: 'Koyu temaya geç',
    emptyTitle: 'Eşleşen açık kaynak proje bulunamadı',
    emptySavedTitle: 'Henüz kaydettiğiniz bir proje yok',
    emptyDescription:
      'Arama kelimesini değiştirmeyi veya aktif kategori ve tür filtrelerini sıfırlamayı deneyin.',
    emptySavedDescription:
      'Beğendiğiniz repo ve skilleri daha sonra hızlıca açmak için yer imi simgesine tıklayın.',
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
    savedOnly: 'Saved',
    allKinds: 'All Types',
    sortStars: 'Most Stars',
    sortFeatured: 'Featured',
    sortAZ: 'A–Z',
    resultsCount: (shown, total) =>
      shown === total ? `${total} open-source projects` : `${shown} of ${total} projects`,
    openRepo: 'GitHub',
    openSite: 'Website',
    saveBookmark: 'Bookmark',
    removeBookmark: 'Remove bookmark',
    submitTool: 'Submit Repo',
    githubLabel: 'GitHub',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    emptyTitle: 'No matching open-source projects',
    emptySavedTitle: 'No saved projects yet',
    emptyDescription:
      'Try broadening your search query or clearing active category and resource type filters.',
    emptySavedDescription:
      'Click the bookmark icon on any repo or skill card to build your personal open-source stack.',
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
