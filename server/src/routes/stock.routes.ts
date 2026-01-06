import { Router } from "express";
import {authMiddleware} from "../middlewares/auth.middleware";
import { addStock, refreshStockPrice,refreshAllStocks, getStockHistory,generateInvestmentSuggestions, searchStocks } from "../controllers/stock.controller";


const router = Router();

router.post("/addstock", authMiddleware, addStock);
router.post("/getstockprice/:id", authMiddleware, refreshStockPrice);
router.patch("/stocks/refresh-all", authMiddleware, refreshAllStocks);
router.get("/getstockhistory/:id",authMiddleware, getStockHistory);
router.get("/suggestion",authMiddleware,generateInvestmentSuggestions);
router.get("/searchStock",authMiddleware,searchStocks)
export default router;
