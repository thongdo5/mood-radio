export const pickRandom = <T>(list: readonly T[]): T => {
  return list[Math.floor(Math.random() * list.length)];
};
