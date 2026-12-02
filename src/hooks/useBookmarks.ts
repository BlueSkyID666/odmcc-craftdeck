import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'craftdeck-bookmarks';

function readStoredBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useBookmarks() {
  const [ids, setIds] = useState<string[]>(readStoredBookmarks);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Ignore storage errors
    }
  }, [ids]);

  const toggleBookmark = useCallback((toolId: string) => {
    setIds((prev) =>
      prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId],
    );
  }, []);

  const bookmarkSet = new Set(ids);

  return {
    bookmarks: bookmarkSet,
    bookmarkCount: ids.length,
    toggleBookmark,
  };
}
