'use client';
import { useCallback, useEffect, useState } from 'react';
import { fetchSuggest } from '../services/fetchSuggest';
import type { SuggestResponse, SuggestType } from '../types';

export function useSuggestMood(mood: string) {
  const [data, setData] = useState<SuggestResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  console.log({
    mood,
  });

  const load = useCallback(
    async (forcedType?: SuggestType) => {
      try {
        setLoading(true);
        setError(null);
        const r = await fetchSuggest(mood, forcedType);
        setData(r);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    },
    [mood]
  );

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shuffle = useCallback(() => {
    load();
  }, [load]);

  const switchType = useCallback((t: SuggestType) => load(t), [load]);

  return {
    data,
    loading,
    error,
    shuffle,
    switchType,
  };
}
