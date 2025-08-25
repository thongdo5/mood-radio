import { kv } from '@vercel/kv';

export const cacheGet = async <T>(key: string): Promise<T | null> => {
  return (await kv.get<T>(key)) ?? null;
};

export const cacheSet = async <T>(key: string, value: T, ttlSec: number) => {
  await kv.set(key, value, { ex: ttlSec });
};

export const cacheSetBaseSet = async (key: string, member: string) => {
  await kv.sadd(key, member);
};

export const cacheSetBaseGet = async (key: string): Promise<string[]> => {
  return (await kv.smembers<string[]>(key)) ?? [];
};
