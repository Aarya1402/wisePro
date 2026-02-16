import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';
import { getDashboardController } from '../controllers/dashboard.controller';
const router = Router();
router.get('/', authMiddleware, getDashboardController);
export default router;
