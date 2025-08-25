import { cookies } from 'next/headers';
import { randomUUID } from 'crypto';

const COOKIE = 'mr_uid';

export const processUserId = async (): Promise<string> => {
  const jar = await cookies();
  let id = jar.get(COOKIE)?.value;

  if (!id) {
    id = randomUUID();
    jar.set({
      name: COOKIE,
      value: id,
      httpOnly: true,
      sameSite: 'lax',
      secure: true,
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
    });
  }

  return id;
};
