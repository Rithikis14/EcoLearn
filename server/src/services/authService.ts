import bcrypt from 'bcryptjs';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { env } from '../config/env.js';
import { userRepository } from '../repositories/userRepository.js';
import { AppError } from '../utils/AppError.js';
import type { IUser } from '../models/User.js';
import type { UserRecord } from '../repositories/userRepository.js';
import type { GoogleAuthInput, LoginInput, RegisterInput } from '../validators/authValidator.js';

const googleClient = new OAuth2Client(env.GOOGLE_CLIENT_ID);

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  points: number;
  createdAt?: Date;
}

export interface AuthResult {
  user: PublicUser;
  token: string;
}

function toPublicUser(user: IUser | UserRecord): PublicUser {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    points: user.points ?? 0,
    createdAt: user.createdAt,
  };
}

function generateToken(userId: string): string {
  const options: SignOptions = {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  };
  return jwt.sign({ id: userId }, env.JWT_SECRET, options);
}

export const authService = {
  async register(input: RegisterInput): Promise<AuthResult> {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw AppError.conflict('User already exists with this email');
    }

    const hashedPassword = await bcrypt.hash(input.password, 10);
    const user = await userRepository.create({
      name: input.name,
      email: input.email,
      password: hashedPassword,
    });

    const token = generateToken(String(user._id));
    return { user: toPublicUser(user), token };
  },

  async login(input: LoginInput): Promise<AuthResult> {
    const user = await userRepository.findByEmail(input.email);
    if (!user || !user.password) {
      throw AppError.unauthorized('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(input.password, user.password);
    if (!isMatch) {
      throw AppError.unauthorized('Invalid email or password');
    }

    const token = generateToken(String(user._id));
    return { user: toPublicUser(user), token };
  },

  async googleAuth(input: GoogleAuthInput): Promise<AuthResult> {
    if (!env.GOOGLE_CLIENT_ID) {
      throw AppError.badRequest('Google OAuth is not configured on the server');
    }

    let payload;
    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: input.credential,
        audience: env.GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch {
      throw AppError.unauthorized('Google authentication failed');
    }

    if (!payload || !payload.email) {
      throw AppError.unauthorized('Invalid Google token payload');
    }

    const { sub: googleId, email, name, picture } = payload;
    let user = await userRepository.findByEmail(email);

    if (!user) {
      user = await userRepository.create({
        name: name || 'EcoLearn User',
        email,
        googleId,
        avatar: picture,
      });
    } else {
      let updated = false;
      if (!user.googleId) {
        user.googleId = googleId;
        updated = true;
      }
      if (!user.avatar && picture) {
        user.avatar = picture;
        updated = true;
      }
      if (updated) {
        await userRepository.save(user);
      }
    }

    const token = generateToken(String(user._id));
    return { user: toPublicUser(user), token };
  },
};
