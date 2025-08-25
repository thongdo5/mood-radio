import { MOODS } from '@/consts/moods';

export const getMoodEmoji = (mood: string) => {
  return MOODS.filter((base) => base.key === mood)[0].emoji;
};
