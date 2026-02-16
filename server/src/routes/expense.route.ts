import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';
import {
  getExpenses,
  createManualExpense,
} from '../controllers/expense.controller';

const router = Router();

router.get('/', authMiddleware, getExpenses);
router.post('/manual', authMiddleware, createManualExpense);

export default router;
