import { createHash } from "node:crypto";
import { getRedis } from "@/lib/redis";

// Request limits for the AI twin. They protect the API bill: each visitor gets
// a few messages a minute, and all visitors together get a fixed number a day.
//
// The counts live in Redis, so they hold across server instances and restarts.
// Without Redis, or if Redis fails, they fall back to counters in memory, which
// only limit one server instance until it restarts.

const PER_MINUTE = Number(process.env.RATE_LIMIT_PER_MIN || 12);
const PER_DAY = Number(process.env.DAILY_REQUEST_CAP || 1500);

export type LimitResult = "ok" | "too_fast" | "daily_cap";

const recentByVisitor = new Map<string, number[]>();
let countedDay = "";
let countToday = 0;

function checkInMemory(visitor: string, now: number, day: string): LimitResult {
  const recent = (recentByVisitor.get(visitor) || []).filter((t) => t > now - 60_000);
  recent.push(now);
  recentByVisitor.set(visitor, recent);
  if (recent.length > PER_MINUTE) return "too_fast";

  if (day !== countedDay) {
    countedDay = day;
    countToday = 0;
  }
  countToday += 1;
  return countToday > PER_DAY ? "daily_cap" : "ok";
}

// Counts this request and says whether it may go ahead.
export async function checkLimits(ip: string): Promise<LimitResult> {
  const now = Date.now();
  const day = new Date(now).toISOString().slice(0, 10);
  // The address is hashed, so no visitor's IP address is ever stored.
  const visitor = createHash("sha256").update(ip).digest("hex").slice(0, 16);

  const redis = getRedis();
  if (!redis) return checkInMemory(visitor, now, day);

  const minuteKey = `twin:minute:${visitor}:${Math.floor(now / 60_000)}`;
  const dayKey = `twin:day:${day}`;
  try {
    const pipeline = redis.pipeline();
    pipeline.incr(minuteKey);
    pipeline.expire(minuteKey, 120);
    pipeline.incr(dayKey);
    pipeline.expire(dayKey, 60 * 60 * 48);
    const [thisMinute, , today] = await pipeline.exec<[number, number, number, number]>();
    if (thisMinute > PER_MINUTE) return "too_fast";
    if (today > PER_DAY) return "daily_cap";
    return "ok";
  } catch {
    return checkInMemory(visitor, now, day);
  }
}
