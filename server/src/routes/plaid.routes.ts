import { Router } from "express";
import {
  createLinkToken,
  exchangePublicToken,
} from "../controllers/plaid.controller";
import { authMiddleware} from "../middlewares/auth.middleware";

const router = Router();

router.post("/create-link-token", authMiddleware, createLinkToken);
router.post("/exchange-token", authMiddleware, exchangePublicToken);

export default router;
