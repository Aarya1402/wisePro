import { Router } from "express";
import { getUserTransactions } from "../controllers/transaction.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authMiddleware, getUserTransactions);
export default router;
