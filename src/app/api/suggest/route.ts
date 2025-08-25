import { HEADERS } from '@/consts/headers';
import { TTL_DAY } from '@/consts/time';
import { SuggestType } from '@/features/suggest';
import { SUGGEST_TYPES } from '@/features/suggest/consts';
import { buildFallback } from '@/features/suggest/services/fallback';
import { cacheGet, cacheSet } from '@/lib/cache';
import { getMood } from '@/lib/getMood';
import { getTodayUTC } from '@/lib/getTodayUTC';
import { getYoutubeSearchUrl } from '@/lib/getYoutubeSearchUrl';
import { getHistory, musicId, quoteId, setHistory } from '@/lib/history';
import { pickRandom } from '@/lib/pickRandom';
import { processUserId } from '@/lib/processUserId';
import { suggestFromAI } from '@/services/ai/suggest';

export const GET = async (req: Request) => {
  const { mood, type } = getMood(new URL(req.url));
  const refinedType = (type ??
    pickRandom<SuggestType>(SUGGEST_TYPES)) as SuggestType;
  const userId = await processUserId();
  const day = getTodayUTC();
  const dailyKey = `daily:${userId}:${day}`;
  const cached = await cacheGet(dailyKey);

  if (cached) {
    return Response.json(cached, {
      headers: HEADERS.cacheControl,
    });
  }

  try {
    const history = await getHistory(userId, refinedType);
    const data = await suggestFromAI(mood, refinedType, { avoid: history });
    const musicType = SUGGEST_TYPES[0];
    const quoteType = SUGGEST_TYPES[1];

    if (type === musicType && data?.recommendations[0]) {
      const { title, artist } = data.recommendations[0];
      data.url = getYoutubeSearchUrl(title, artist);
    }

    const payload = { day, userId, mood, refinedType, ...data };
    await cacheSet(dailyKey, payload, TTL_DAY);

    if (type === musicType && payload?.recommendations?.[0]) {
      const it = payload.recommendations[0];
      await setHistory(userId, musicType, musicId(it.title, it.artist));
    }

    if (type === quoteType && payload?.content) {
      await setHistory(
        userId,
        quoteType,
        quoteId(payload.content, payload.author)
      );
    }

    return Response.json(payload, {
      headers: HEADERS.cacheControl,
    });
  } catch (error) {
    console.error({
      error,
    });

    const data = buildFallback(refinedType, mood);
    return Response.json(
      { mood, ...data },
      {
        headers: HEADERS.cacheControl,
      }
    );
  }
};
