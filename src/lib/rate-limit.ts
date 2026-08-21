import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { CONFIG } from './config';

// Stockage mémoire de secours si Upstash n'est pas encore configuré en local
interface MemoryRecord {
  count: number;
  resetAt: number;
}
const inMemoryStore = new Map<string, MemoryRecord>();

let ratelimitInstance: Ratelimit | null = null;

if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  try {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });

    ratelimitInstance = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(
        CONFIG.rateLimit.requests,
        `${CONFIG.rateLimit.windowMinutes} m`
      ),
      analytics: true,
      prefix: 'eywa_ratelimit_recruitment',
    });
  } catch (err) {
    console.warn('⚠️ Upstash Redis init error, using in-memory fallback:', err);
  }
}

/**
 * Vérification du rate limit par IP
 * 3 requêtes / IP / 10 minutes
 */
export async function checkRateLimit(
  ip: string
): Promise<{ success: boolean; limit: number; remaining: number; reset: number }> {
  // Si Upstash Redis est configuré
  if (ratelimitInstance) {
    try {
      const result = await ratelimitInstance.limit(ip);
      return {
        success: result.success,
        limit: result.limit,
        remaining: result.remaining,
        reset: result.reset,
      };
    } catch (err) {
      console.warn('Upstash rate limit error, falling back to in-memory store', err);
    }
  }

  // Fallback in-memory
  const now = Date.now();
  const windowMs = CONFIG.rateLimit.windowSeconds * 1000;
  const existing = inMemoryStore.get(ip);

  if (!existing || now > existing.resetAt) {
    inMemoryStore.set(ip, {
      count: 1,
      resetAt: now + windowMs,
    });
    return {
      success: true,
      limit: CONFIG.rateLimit.requests,
      remaining: CONFIG.rateLimit.requests - 1,
      reset: Math.floor((now + windowMs) / 1000),
    };
  }

  if (existing.count >= CONFIG.rateLimit.requests) {
    return {
      success: false,
      limit: CONFIG.rateLimit.requests,
      remaining: 0,
      reset: Math.floor(existing.resetAt / 1000),
    };
  }

  existing.count += 1;
  return {
    success: true,
    limit: CONFIG.rateLimit.requests,
    remaining: CONFIG.rateLimit.requests - existing.count,
    reset: Math.floor(existing.resetAt / 1000),
  };
}
