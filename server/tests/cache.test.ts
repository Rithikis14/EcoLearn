import { describe, it, expect, vi } from 'vitest';
import { MemoryCache } from '../src/utils/cache.js';

describe('MemoryCache', () => {
  it('stores and retrieves values before TTL expires', () => {
    const cache = new MemoryCache<string>(1000);
    cache.set('key1', 'value1');
    expect(cache.get('key1')).toBe('value1');
  });

  it('returns undefined after TTL expires', () => {
    vi.useFakeTimers();
    const cache = new MemoryCache<string>(500);
    cache.set('key2', 'value2');
    vi.advanceTimersByTime(600);
    expect(cache.get('key2')).toBeUndefined();
    vi.useRealTimers();
  });

  it('getOrSet caches fetcher result', async () => {
    const cache = new MemoryCache<number>(1000);
    const fetcher = vi.fn(async () => 42);

    const first = await cache.getOrSet('answer', fetcher);
    const second = await cache.getOrSet('answer', fetcher);

    expect(first).toBe(42);
    expect(second).toBe(42);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
});
