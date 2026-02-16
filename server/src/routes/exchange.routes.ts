import { Router } from 'express';

import {
  convertWithLockedRate,
  getExchangeRate,
  lockExchangeRate,
} from '../controllers/exchange.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.get('/rate', authMiddleware, getExchangeRate);
router.post('/lock', authMiddleware, lockExchangeRate);
router.post('/convert', authMiddleware, convertWithLockedRate);

export default router;
