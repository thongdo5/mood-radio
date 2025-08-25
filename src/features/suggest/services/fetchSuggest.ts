import { SuggestResponse, SuggestType } from '../types';

export const fetchSuggest = async (
  mood: string,
  type?: SuggestType
): Promise<SuggestResponse> => {
  const qs = new URLSearchParams({ mood, ...(type ? { type } : {}) });
  const res = await fetch(`/api/suggest?${qs.toString()}`, {
    cache: 'no-store',
  });

  if (!res.ok) throw new Error(`Suggest HTTP ${res.status}`);

  return (await res.json()) as SuggestResponse;
};
