import crypto from 'node:crypto';
import mongoose from 'mongoose';
import User, { type IUser } from '../models/User.js';
import { env } from '../config/env.js';

export interface CreateUserParams {
  name: string;
  email: string;
  password?: string;
  googleId?: string;
  avatar?: string;
}

export interface UserRecord {
  _id: string;
  name: string;
  email: string;
  password?: string;
  googleId?: string;
  avatar?: string;
  points: number;
  createdAt: Date;
}

const memoryUsers = new Map<string, UserRecord>();

function isDbConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

function useMemoryFallback(): boolean {
  return !isDbConnected() && env.NODE_ENV === 'development';
}

export const userRepository = {
  async findByEmail(email: string): Promise<IUser | UserRecord | null> {
    const normalized = email.toLowerCase().trim();
    if (useMemoryFallback()) {
      for (const user of memoryUsers.values()) {
        if (user.email === normalized) return user;
      }
      return null;
    }
    return User.findOne({ email: normalized });
  },

  async findById(id: string): Promise<IUser | UserRecord | null> {
    if (useMemoryFallback()) {
      return memoryUsers.get(id) ?? null;
    }
    return User.findById(id);
  },

  async create(data: CreateUserParams): Promise<IUser | UserRecord> {
    if (useMemoryFallback()) {
      const record: UserRecord = {
        _id: crypto.randomUUID(),
        name: data.name,
        email: data.email.toLowerCase().trim(),
        password: data.password,
        googleId: data.googleId,
        avatar: data.avatar,
        points: 0,
        createdAt: new Date(),
      };
      memoryUsers.set(record._id, record);
      return record;
    }
    return User.create(data);
  },

  async save(user: IUser | UserRecord): Promise<IUser | UserRecord> {
    if (useMemoryFallback()) {
      const record = user as UserRecord;
      memoryUsers.set(record._id, record);
      return record;
    }
    return (user as IUser).save();
  },

  async findTopByPoints(
    limit = 20
  ): Promise<Pick<UserRecord, '_id' | 'name' | 'avatar' | 'points'>[]> {
    if (useMemoryFallback()) {
      return [...memoryUsers.values()]
        .sort((a, b) => b.points - a.points)
        .slice(0, limit)
        .map(({ _id, name, avatar, points }) => ({ _id, name, avatar, points }));
    }
    const docs = await User.find()
      .select('name avatar points')
      .sort({ points: -1 })
      .limit(limit)
      .lean();
    return docs.map((u) => ({
      _id: String(u._id),
      name: u.name,
      avatar: u.avatar,
      points: u.points,
    }));
  },
};
