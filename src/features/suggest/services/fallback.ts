import { getYoutubeSearchUrl } from '@/lib/getYoutubeSearchUrl';
import { SEED_MUSIC, SEED_QUOTES, SUGGEST_TYPES } from '../consts';
import type { SuggestType, SuggestResponse, MusicItem } from '../types';

export function buildFallback(
  type: SuggestType,
  mood: string
): SuggestResponse {
  const key = (mood || 'calm').toLowerCase();

  if (type === SUGGEST_TYPES[0]) {
    const seeds = (SEED_MUSIC[key] ?? SEED_MUSIC.calm) as unknown as MusicItem;
    return {
      type,
      mood: key,
      recommendations: [seeds],
      url: getYoutubeSearchUrl(seeds.title, seeds.artist),
    };
  }

  const items = SEED_QUOTES[key] ?? SEED_QUOTES.calm;
  return { type, mood: key, ...items } as unknown as SuggestResponse;
}
