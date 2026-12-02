import { useCallback, useEffect, useState } from 'react';
import { CATEGORIES } from '../data/categories';
import type { CategoryId, Locale, ResourceKind, SortMode } from '../types/tool';

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.id));
const VALID_KINDS = new Set<string>(['skill', 'app', 'library', 'workflow', 'assets']);
const LOCALE_STORAGE_KEY = 'craftdeck-locale';

interface DirectoryState {
  locale: Locale;
  category: CategoryId | 'all';
  subcategory: string | 'all';
  kind: ResourceKind | 'all';
  query: string;
  savedOnly: boolean;
  sort: SortMode;
}

function getInitialLocale(urlParam: string | null): Locale {
  if (urlParam === 'en' || urlParam === 'tr') return urlParam;
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (stored === 'en' || stored === 'tr') return stored;
    } catch {
      // ignore
    }
  }
  return 'en';
}

function readInitialState(): DirectoryState {
  if (typeof window === 'undefined') {
    return {
      locale: 'en',
      category: 'all',
      subcategory: 'all',
      kind: 'all',
      query: '',
      savedOnly: false,
      sort: 'stars',
    };
  }

  const params = new URLSearchParams(window.location.search);
  const rawCategory = params.get('category');
  const category: CategoryId | 'all' =
    rawCategory && VALID_CATEGORIES.has(rawCategory) ? (rawCategory as CategoryId) : 'all';

  const rawSub = params.get('sub');
  const validSubs =
    category === 'all'
      ? new Set<string>()
      : new Set(CATEGORIES.find((c) => c.id === category)?.subcategories.map((s) => s.id) ?? []);
  const subcategory = rawSub && validSubs.has(rawSub) ? rawSub : 'all';

  const rawKind = params.get('type');
  const kind: ResourceKind | 'all' =
    rawKind && VALID_KINDS.has(rawKind) ? (rawKind as ResourceKind) : 'all';

  const rawSort = params.get('sort');
  const sort: SortMode =
    rawSort === 'az' || rawSort === 'featured' || rawSort === 'stars' ? rawSort : 'stars';

  return {
    locale: getInitialLocale(params.get('lang')),
    category,
    subcategory,
    kind,
    query: params.get('q') ?? '',
    savedOnly: params.get('saved') === '1',
    sort,
  };
}

export function useDirectoryState() {
  const [state, setState] = useState<DirectoryState>(readInitialState);

  useEffect(() => {
    document.documentElement.lang = state.locale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, state.locale);
    } catch {
      // ignore
    }
  }, [state.locale]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (state.category !== 'all') params.set('category', state.category);
    if (state.subcategory !== 'all') params.set('sub', state.subcategory);
    if (state.kind !== 'all') params.set('type', state.kind);
    if (state.query.trim()) params.set('q', state.query.trim());
    if (state.savedOnly) params.set('saved', '1');
    if (state.sort !== 'stars') params.set('sort', state.sort);
    if (state.locale === 'tr') params.set('lang', 'tr');

    const queryString = params.toString();
    const nextUrl = `${window.location.pathname}${queryString ? `?${queryString}` : ''}`;
    window.history.replaceState(null, '', nextUrl);
  }, [state]);

  const setLocale = useCallback((locale: Locale) => {
    setState((prev) => ({ ...prev, locale }));
  }, []);

  const setCategory = useCallback((category: CategoryId | 'all') => {
    setState((prev) => ({
      ...prev,
      category,
      subcategory: 'all',
      savedOnly: false,
    }));
  }, []);

  const setSubcategory = useCallback((subcategory: string | 'all') => {
    setState((prev) => ({ ...prev, subcategory }));
  }, []);

  const setKind = useCallback((kind: ResourceKind | 'all') => {
    setState((prev) => ({ ...prev, kind }));
  }, []);

  const setQuery = useCallback((query: string) => {
    setState((prev) => ({ ...prev, query }));
  }, []);

  const toggleSavedOnly = useCallback(() => {
    setState((prev) => ({ ...prev, savedOnly: !prev.savedOnly }));
  }, []);

  const setSort = useCallback((sort: SortMode) => {
    setState((prev) => ({ ...prev, sort }));
  }, []);

  const resetFilters = useCallback(() => {
    setState((prev) => ({
      ...prev,
      category: 'all',
      subcategory: 'all',
      kind: 'all',
      query: '',
      savedOnly: false,
      sort: 'stars',
    }));
  }, []);

  const hasActiveFilters =
    state.category !== 'all' ||
    state.subcategory !== 'all' ||
    state.kind !== 'all' ||
    state.query.trim().length > 0 ||
    state.savedOnly;

  return {
    ...state,
    hasActiveFilters,
    setLocale,
    setCategory,
    setSubcategory,
    setKind,
    setQuery,
    toggleSavedOnly,
    setSort,
    resetFilters,
  };
}
