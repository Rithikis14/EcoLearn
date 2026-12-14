import { Router } from 'express';
import { googleAuth, loginUser, registerUser } from '../controllers/authController.js';
import { validateBody } from '../middleware/validate.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { googleAuthSchema, loginSchema, registerSchema } from '../validators/authValidator.js';

const router = Router();

router.use(authLimiter);

router.post('/register', validateBody(registerSchema), registerUser);
router.post('/login', validateBody(loginSchema), loginUser);
router.post('/google', validateBody(googleAuthSchema), googleAuth);

export default router;
