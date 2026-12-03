export interface SearchHistoryEntry {
  id: string;
  createdAt: string;
  productLabel: string;
  couponCodes: string[];
  source: 'USER_PASTED';
}

const STORAGE_KEY = 'smart-cupom.search-history.v1';
const MAX_ENTRIES = 20;

export function readSearchHistory(storage: Storage): SearchHistoryEntry[] {
  try {
    const value: unknown = JSON.parse(storage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(value)) return [];
    return value.filter((entry): entry is SearchHistoryEntry =>
      typeof entry === 'object' && entry !== null &&
      typeof entry.id === 'string' && typeof entry.createdAt === 'string' &&
      typeof entry.productLabel === 'string' && Array.isArray(entry.couponCodes) &&
      entry.couponCodes.every((code: unknown) => typeof code === 'string') && entry.source === 'USER_PASTED'
    ).slice(0, MAX_ENTRIES);
  } catch {
    return [];
  }
}

export function saveSearchHistory(storage: Storage, entry: SearchHistoryEntry): SearchHistoryEntry[] {
  const entries = [entry, ...readSearchHistory(storage).filter((item) => item.id !== entry.id)].slice(0, MAX_ENTRIES);
  try { storage.setItem(STORAGE_KEY, JSON.stringify(entries)); } catch { /* Storage can be disabled or full. */ }
  return entries;
}

export function clearSearchHistory(storage: Storage): void {
  try { storage.removeItem(STORAGE_KEY); } catch { /* Storage can be disabled. */ }
}
