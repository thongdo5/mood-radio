import { SuggestType } from '@/features/suggest';
import { cacheSetBaseSet, cacheSetBaseGet } from './cache';

export function musicId(title: string, artist: string) {
  const t = title.trim().toLowerCase();
  const a = artist.trim().toLowerCase();
  return `music:${t}::${a}`;
}
export function quoteId(content: string, author: string) {
  const c = content.trim().toLowerCase();
  const a = author.trim().toLowerCase();
  return `quote:${c}::${a}`;
}

export async function getHistory(userId: string, type: SuggestType) {
  return await cacheSetBaseGet(`history:${type}:${userId}`);
}

export async function setHistory(
  userId: string,
  type: SuggestType,
  id: string
) {
  await cacheSetBaseSet(`history:${type}:${userId}`, id);
}
