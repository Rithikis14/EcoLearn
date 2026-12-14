import type { Request, Response } from 'express';
import { authService } from '../services/authService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import type { GoogleAuthInput, LoginInput, RegisterInput } from '../validators/authValidator.js';

export const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.register(req.body as RegisterInput);
  res.status(201).json(result);
});

export const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.login(req.body as LoginInput);
  res.status(200).json(result);
});

export const googleAuth = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.googleAuth(req.body as GoogleAuthInput);
  res.status(200).json(result);
});
