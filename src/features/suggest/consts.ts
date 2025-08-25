export const SUGGEST_TYPES = ['music', 'quote', 'activity'] as const;
export type SuggestType = (typeof SUGGEST_TYPES)[number];

export const SEED_MUSIC: Record<string, { title: string; artist: string }[]> = {
  happy: [{ title: "Good Life", artist: "OneRepublic" }],
  calm:  [{ title: "Weightless", artist: "Marconi Union" }],
  sad:   [{ title: "Fix You", artist: "Coldplay" }],
  bored: [{ title: "Blinding Lights", artist: "The Weeknd" }],
  angry: [{ title: "Stronger", artist: "Kanye West" }],
};

export const SEED_QUOTES: Record<string, { content: string; author: string }[]> = {
  happy: [{ content: "Collect moments, not things.", author: "Unknown" }],
  calm:  [{ content: "This too shall pass.", author: "Persian Proverb" }],
  sad:   [{ content: "No rain, no flowers.", author: "Unknown" }],
  bored: [{ content: "Boredom is the root of all evil.", author: "Kierkegaard" }],
  angry: [{ content: "Speak when you are angry, and you’ll make the best speech you’ll ever regret.", author: "Ambrose Bierce" }],
};

export const SEED_ACTIVITIES: Record<string, { title: string }[]> = {
  happy: [{ title: "Call a friend and share something positive." }],
  calm:  [{ title: "Practice box breathing for 2 minutes (inhale 4, hold 4, exhale 4, hold 4)." }],
  sad:   [{ title: "Write down three things you are grateful for." }],
  bored: [{ title: "Take a 7-minute brisk walk outside." }],
  angry: [{ title: "Do 20 jumping jacks to release some energy." }],
};