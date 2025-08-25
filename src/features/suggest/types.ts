export type SuggestType = 'music' | 'quote' | 'activity';

export type MusicItem = {
  title: string;
  artist: string;
};

export type QuoteItem = { text: string; author?: string };

export type ActivityItem = {
  description: string;
  duration: string;
  location: string;
  name: string;
  participants: string;
  supplies?: string[];
};

export type MusicResp = {
  type: 'music';
  mood: string;
  recommendations: MusicItem[];
  url?: string;
};

export type QuoteResp = {
  type: 'quote';
  mood: string;
  author: string;
  content: string;
};

export type ActivityResp = { type: 'activity'; activities: ActivityItem[] };

export type SuggestResponse = MusicResp | QuoteResp | ActivityResp;
