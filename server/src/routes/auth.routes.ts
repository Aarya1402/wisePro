import { Router } from "express";
import * as controller from "../controllers/auth.controller";

const router = Router();

router.post("/signup", controller.signup);
router.get("/verify-email", controller.verifyEmail);
router.post("/login", controller.login);
router.post("/verify-mfa", controller.verifyMfa);
router.get("/getuser", controller.getUser);

export default router;
