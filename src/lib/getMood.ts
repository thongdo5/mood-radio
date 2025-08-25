export const getMood = (url: URL) => {
  const type = url.searchParams.get('type');
  const mood = (url.searchParams.get('mood') ?? 'calm').toLowerCase();

  return {
    type,
    mood,
  };
};
