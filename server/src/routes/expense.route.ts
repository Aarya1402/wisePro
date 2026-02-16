import { Router } from 'express';

import {
  createManualExpense,
  getExpenses,
} from '../controllers/expense.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', authMiddleware, getExpenses);
router.post('/manual', authMiddleware, createManualExpense);

export default router;
