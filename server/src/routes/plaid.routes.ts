import { Router } from "express";
import {
  createLinkToken,
  exchangePublicToken,
  getAccounts,
  getTransactions,
  createTransaction,
  fetchByFilter
} from "../controllers/plaid.controller";
import { authMiddleware } from "../middlewares/auth.middleware";


const router = Router();


router.post("/create-link-token", authMiddleware, createLinkToken);
router.post("/exchange-token", authMiddleware, exchangePublicToken);
router.post("/transaction", authMiddleware, createTransaction);
router.get("/accounts", authMiddleware, getAccounts);
router.get("/transaction/filter", authMiddleware, fetchByFilter)
router.get("/transactions", authMiddleware, getTransactions);




export default router;



