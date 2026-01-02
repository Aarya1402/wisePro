import { Router } from "express";
import { getFinancialHealth } from "../controllers/financialHealth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/financial-health", authMiddleware, getFinancialHealth);

export default router;
