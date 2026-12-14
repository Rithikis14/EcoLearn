import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { z } from 'zod';

const localEnvPath = path.resolve(process.cwd(), '.env');
const rootEnvPath = path.resolve(process.cwd(), '../.env');
dotenv.config({ path: fs.existsSync(localEnvPath) ? localEnvPath : rootEnvPath });

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(5000),
  MONGO_URI: z.string().min(1).default('mongodb://127.0.0.1:27017/ecolearn'),
  JWT_SECRET: z.string().min(1).default('dev_ecolearn_jwt_secret_change_me'),
  JWT_EXPIRES_IN: z.string().min(1).default('7d'),
  GOOGLE_CLIENT_ID: z.string().optional(),
  CORS_ORIGINS: z
    .string()
    .default('http://localhost:5173,http://localhost:3000,https://eco-learn-iota.vercel.app'),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(15 * 60 * 1000),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(100),
});

export type EnvConfig = z.infer<typeof envSchema> & {
  allowedOrigins: string[];
};

export function loadEnv(raw: NodeJS.ProcessEnv = process.env): EnvConfig {
  const parsed = envSchema.safeParse(raw);
  if (!parsed.success) {
    const formatted = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment configuration: ${formatted}`);
  }

  if (
    parsed.data.NODE_ENV === 'production' &&
    parsed.data.JWT_SECRET === 'dev_ecolearn_jwt_secret_change_me'
  ) {
    throw new Error('JWT_SECRET must be explicitly set in production');
  }

  const allowedOrigins = parsed.data.CORS_ORIGINS.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    ...parsed.data,
    allowedOrigins,
  };
}

export const env = loadEnv();
