import { Router } from "express";
import { getAccountTransactions, getUserTransactions } from "../controllers/transaction.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authMiddleware, getUserTransactions);
router.get("/:accountId", authMiddleware, getAccountTransactions);
export default router;
