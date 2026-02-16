import { Router } from 'express';

import {
  getFinancialHeadlines,
  getStockNews,
} from '../controllers/news.controller';

const router = Router();

router.get('/headlines', getFinancialHeadlines);
router.get('/stock/:symbol', getStockNews);

export default router;
