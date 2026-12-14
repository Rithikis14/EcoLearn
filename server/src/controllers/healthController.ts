import type { Request, Response } from 'express';
import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { appCache } from '../utils/cache.js';

export function getHealth(_req: Request, res: Response): void {
  const payload = {
    status: 'OK',
    message: 'EcoLearn Server Running',
    environment: env.NODE_ENV,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  };
  res.status(200).json(payload);
}

export async function getReadiness(_req: Request, res: Response): Promise<void> {
  const dbReady = mongoose.connection.readyState === 1;
  const usingFallback = !dbReady && env.NODE_ENV === 'development';
  const cachedStatus = await appCache.getOrSet(
    'health:readiness-meta',
    async () => ({ checkedAt: new Date().toISOString() }),
    5_000
  );

  res.status(dbReady || usingFallback ? 200 : 503).json({
    status: dbReady ? 'READY' : usingFallback ? 'READY_IN_MEMORY' : 'DEGRADED',
    database: dbReady ? 'connected' : usingFallback ? 'in-memory-fallback' : 'disconnected',
    ...cachedStatus,
  });
}
