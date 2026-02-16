import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';
import {
  setBudget,
  getBudgetSummary,
  updateBudget,
} from '../controllers/budget.controller';

const router = Router();

router.post('/', authMiddleware, setBudget);
router.get('/summary', authMiddleware, getBudgetSummary);
router.patch('/:id', authMiddleware, updateBudget);
export default router;
