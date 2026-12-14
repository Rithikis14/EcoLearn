import mongoose from 'mongoose';
import { env } from './config/env.js';
import { createApp } from './app.js';

async function connectDatabase(): Promise<void> {
  try {
    await mongoose.connect(env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('[Database] Connected successfully to MongoDB');
  } catch (err) {
    if (env.NODE_ENV === 'production') {
      throw err;
    }
    console.warn(
      `[Database] MongoDB unreachable at ${env.MONGO_URI}. Using in-memory store for ${env.NODE_ENV} mode.`
    );
  }
}

async function bootstrap(): Promise<void> {
  const app = createApp();
  await connectDatabase();

  const server = app.listen(env.PORT, () => {
    console.log(`[Server] EcoLearn API running on http://localhost:${env.PORT} (${env.NODE_ENV})`);
  });

  const shutdown = async (signal: string) => {
    console.log(`[Server] ${signal} received, shutting down gracefully...`);
    server.close(async () => {
      if (mongoose.connection.readyState !== 0) {
        await mongoose.connection.close();
      }
      process.exit(0);
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

bootstrap().catch((err) => {
  console.error('[Startup] Failed to start server:', err);
  process.exit(1);
});
