import { redis } from './redis';

export async function rateLimit(key: string, limit = 100, windowSeconds = 3600) {
  const now = Math.floor(Date.now() / 1000);
  const keyName = `rate:${key}:${Math.floor(now / windowSeconds)}`;
  const count = await redis.incr(keyName);
  if (count === 1) await redis.expire(keyName, windowSeconds);
  return count <= limit;
}
