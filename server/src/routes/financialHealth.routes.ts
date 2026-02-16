import { Router } from 'express';

import {
  getFinancialHealth,
  recalculateFinancialHealth,
} from '../controllers/financialHealth.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.get('/financial-health', authMiddleware, getFinancialHealth);
router.post('/recalculate', authMiddleware, recalculateFinancialHealth);

export default router;
