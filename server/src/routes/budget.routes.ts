import { Router } from "express";
import {authMiddleware} from "../middlewares/auth.middleware";
import {
  setBudget,
  getBudgetSummary,
} from "../controllers/budget.controller";

const router = Router();

router.post("/", authMiddleware, setBudget);
router.get("/summary", authMiddleware, getBudgetSummary);

export default router;
