import { Router } from "express";
import { getAccount } from "../controllers/account.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authMiddleware, getAccount);;
export default router;
