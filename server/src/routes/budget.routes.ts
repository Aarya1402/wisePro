import { Router } from 'express';

import {
  getBudgetSummary,
  setBudget,
  updateBudget,
} from '../controllers/budget.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.post('/', authMiddleware, setBudget);
router.get('/summary', authMiddleware, getBudgetSummary);
router.patch('/:id', authMiddleware, updateBudget);
export default router;
