import { useMemo } from 'react';
import { FilterBar } from './components/FilterBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ToolGrid } from './components/ToolGrid';
import { ALL_TOOLS, filterTools } from './data/tools';
import { useBookmarks } from './hooks/useBookmarks';
import { useDirectoryState } from './hooks/useDirectoryState';
import { useTheme } from './hooks/useTheme';
import { TRANSLATIONS } from './i18n/translations';
import type { CategoryId } from './types/tool';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { bookmarks, bookmarkCount, toggleBookmark } = useBookmarks();
  const directory = useDirectoryState();

  const t = TRANSLATIONS[directory.locale];

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId | 'all', number> = {
      all: ALL_TOOLS.length,
      ai: 0,
      web: 0,
      'graphic-design': 0,
      'video-editing': 0,
    };
    for (const tool of ALL_TOOLS) {
      counts[tool.category] += 1;
    }
    return counts;
  }, []);

  const kindCounts = useMemo(() => {
    const baseFiltered = filterTools(ALL_TOOLS, {
      category: directory.category,
      subcategory: directory.subcategory,
      kind: 'all',
      query: directory.query,
      savedOnly: directory.savedOnly,
      bookmarks,
      sort: directory.sort,
    });
    const counts = {
      skill: 0,
      app: 0,
      library: 0,
      workflow: 0,
      assets: 0,
    };
    for (const tool of baseFiltered) {
      counts[tool.kind] += 1;
    }
    return counts;
  }, [
    directory.category,
    directory.subcategory,
    directory.query,
    directory.savedOnly,
    bookmarks,
    directory.sort,
  ]);

  const filteredTools = useMemo(
    () =>
      filterTools(ALL_TOOLS, {
        category: directory.category,
        subcategory: directory.subcategory,
        kind: directory.kind,
        query: directory.query,
        savedOnly: directory.savedOnly,
        bookmarks,
        sort: directory.sort,
      }),
    [
      directory.category,
      directory.subcategory,
      directory.kind,
      directory.query,
      directory.savedOnly,
      bookmarks,
      directory.sort,
    ],
  );

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <Header
        locale={directory.locale}
        theme={theme}
        t={t}
        onLocaleChange={directory.setLocale}
        onToggleTheme={toggleTheme}
        onResetHome={directory.resetFilters}
      />

      <main className="flex-1">
        <HeroSection
          query={directory.query}
          totalTools={ALL_TOOLS.length}
          t={t}
          onQueryChange={directory.setQuery}
        />

        <FilterBar
          locale={directory.locale}
          t={t}
          category={directory.category}
          subcategory={directory.subcategory}
          kind={directory.kind}
          savedOnly={directory.savedOnly}
          sort={directory.sort}
          categoryCounts={categoryCounts}
          kindCounts={kindCounts}
          bookmarkCount={bookmarkCount}
          shownCount={filteredTools.length}
          totalCount={ALL_TOOLS.length}
          hasActiveFilters={directory.hasActiveFilters}
          onCategoryChange={directory.setCategory}
          onSubcategoryChange={directory.setSubcategory}
          onKindChange={directory.setKind}
          onToggleSavedOnly={directory.toggleSavedOnly}
          onSortChange={directory.setSort}
          onResetFilters={directory.resetFilters}
        />

        <ToolGrid
          tools={filteredTools}
          locale={directory.locale}
          t={t}
          savedOnly={directory.savedOnly}
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
          onTagClick={(tag) => directory.setQuery(tag)}
          onResetFilters={directory.resetFilters}
        />
      </main>

      <Footer t={t} />
    </div>
  );
}

export default App;
