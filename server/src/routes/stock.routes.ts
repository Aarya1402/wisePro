import { Router } from "express";
import {authMiddleware} from "../middlewares/auth.middleware";
import { addStock, refreshStockPrice,refreshAllStocks } from "../controllers/stock.controller";


const router = Router();

router.post("/addstock", authMiddleware, addStock);
router.post("/getstockprice/:id", authMiddleware, refreshStockPrice);
router.patch(
  "/stocks/refresh-all",
  authMiddleware,
  refreshAllStocks
);

export default router;
