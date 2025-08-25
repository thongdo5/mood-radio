export const getYoutubeSearchUrl = (title: string, artist: string) => {
  const q = `${title} ${artist ?? ''}`.trim();
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(
    q
  )}`;
};
