import { Redis } from "@upstash/redis";

// The one Redis client, used by the visitor counter and by the AI twin's
// request limits. Returns null when no database is configured (for example in
// local development); both callers work without it.
export function getRedis(): Redis | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}
