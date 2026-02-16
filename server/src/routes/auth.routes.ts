import { Router } from 'express';

import * as controller from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
const router = Router();

router.post('/signup', controller.signup);
router.get('/verify-email', controller.verifyEmail);
router.post('/login', controller.login);
router.post('/verify-mfa', controller.verifyMfa);
router.get('/getuser', authMiddleware, controller.getUser);
router.patch('/update', authMiddleware, controller.updateUser);
router.delete('/delete', authMiddleware, controller.deleteUser);
router.patch('/change-password', authMiddleware, controller.changePassword);
export default router;
