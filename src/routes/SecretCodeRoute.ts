import { Router, Request, Response, NextFunction } from 'express';
import SecretCodeController from '../controllers/SecretCodeController';
import { authenticateToken, requireRole } from '../middlewares/authMiddleware';

const router = Router();

router.get(
    '/quota',
    authenticateToken,
    requireRole(['User', 'Admin']),
    (request: Request, response: Response, next: NextFunction) =>
        SecretCodeController.getQuota(request, response, next)
);

router.post(
    '/redeem',
    authenticateToken,
    requireRole(['User', 'Admin']),
    (request: Request, response: Response, next: NextFunction) =>
        SecretCodeController.redeem(request, response, next)
);

export default router;
