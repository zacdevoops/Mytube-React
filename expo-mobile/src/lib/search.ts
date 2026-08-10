import { featured, recommended } from '@/data/mytube-data';
import type { Media } from '@/types/media';

/** Deduped corpus from featured + recommended mock media. */
export function getSearchableMedia(): Media[] {
  const byId = new Map<string, Media>();
  for (const item of [featured, ...recommended]) {
    if (!byId.has(item.id)) {
      byId.set(item.id, item);
    }
  }
  return [...byId.values()];
}

/**
 * Case-insensitive substring match against available Media fields.
 * Empty / whitespace query returns no results (discovery UI handles empty query).
 */
export function searchMedia(query: string, media: Media[]): Media[] {
  const needle = query.trim().toLowerCase();
  if (needle.length === 0) {
    return [];
  }

  return media.filter((item) => {
    const fields = [item.title, item.channel, item.hashtag, item.description, item.meta];
    return fields.some((field) => field != null && field.toLowerCase().includes(needle));
  });
}
