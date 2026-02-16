import { Router } from 'express';

import {
  addStock,
  generateInvestmentSuggestions,
  refreshAllStocks,
  refreshStockPrice,
  searchStocks,
} from '../controllers/stock.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.post('/addstock', authMiddleware, addStock);
router.post('/getstockprice/:id', authMiddleware, refreshStockPrice);
router.patch('/stocks/refresh-all', authMiddleware, refreshAllStocks);

router.get('/suggestion', authMiddleware, generateInvestmentSuggestions);
router.get('/searchStock', authMiddleware, searchStocks);
export default router;
