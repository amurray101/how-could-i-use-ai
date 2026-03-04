const CACHE_PREFIX = 'howcouldai_';
const CACHE_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const STALE_THRESHOLD_MS = 3 * 24 * 60 * 60 * 1000; // 3 days

export function getCache(professionId) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + professionId);
    if (!raw) return null;

    const { data, timestamp } = JSON.parse(raw);
    const age = Date.now() - timestamp;

    if (age > CACHE_DURATION_MS) {
      localStorage.removeItem(CACHE_PREFIX + professionId);
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

export function isCacheStale(professionId) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + professionId);
    if (!raw) return true;

    const { timestamp } = JSON.parse(raw);
    return Date.now() - timestamp > STALE_THRESHOLD_MS;
  } catch {
    return true;
  }
}

export function setCache(professionId, data) {
  try {
    const entry = JSON.stringify({ data, timestamp: Date.now() });
    localStorage.setItem(CACHE_PREFIX + professionId, entry);
  } catch {
    // localStorage full or unavailable — fail silently
  }
}
