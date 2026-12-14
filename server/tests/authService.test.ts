import { describe, it, expect, vi, beforeEach } from 'vitest';
import bcrypt from 'bcryptjs';
import { authService } from '../src/services/authService.js';
import { userRepository } from '../src/repositories/userRepository.js';
import { AppError } from '../src/utils/AppError.js';

vi.mock('../src/repositories/userRepository.js', () => ({
  userRepository: {
    findByEmail: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
  },
}));

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('registers a new user and returns a token', async () => {
    vi.mocked(userRepository.findByEmail).mockResolvedValue(null);
    vi.mocked(userRepository.create).mockResolvedValue({
      _id: 'user-123',
      name: 'Ada Lovelace',
      email: 'ada@ecolearn.edu',
      points: 0,
    } as never);

    const result = await authService.register({
      name: 'Ada Lovelace',
      email: 'ada@ecolearn.edu',
      password: 'password123',
    });

    expect(result.user.id).toBe('user-123');
    expect(result.user.email).toBe('ada@ecolearn.edu');
    expect(typeof result.token).toBe('string');
    expect(result.token.length).toBeGreaterThan(10);
  });

  it('throws conflict when registering an existing email', async () => {
    vi.mocked(userRepository.findByEmail).mockResolvedValue({ _id: 'existing' } as never);

    await expect(
      authService.register({
        name: 'Ada',
        email: 'ada@ecolearn.edu',
        password: 'password123',
      })
    ).rejects.toThrow(AppError);
  });

  it('logs in a user with valid credentials', async () => {
    const hashedPassword = await bcrypt.hash('secret123', 4);
    vi.mocked(userRepository.findByEmail).mockResolvedValue({
      _id: 'user-456',
      name: 'Eco Learner',
      email: 'eco@ecolearn.edu',
      password: hashedPassword,
      points: 120,
    } as never);

    const result = await authService.login({
      email: 'eco@ecolearn.edu',
      password: 'secret123',
    });

    expect(result.user.points).toBe(120);
    expect(typeof result.token).toBe('string');
  });
});
