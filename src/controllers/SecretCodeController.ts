import { Request, Response, NextFunction } from 'express';
import SecretCodeService from '../services/SecretCodeService';

class SecretCodeController {
    async getQuota(request: Request, response: Response, next: NextFunction): Promise<void> {
        try {
            const userId = request.user?.id;
            if (!userId) {
                response.status(401).json({ message: 'Non authentifié' });
                return;
            }
            const quota = await SecretCodeService.getQuota(userId);
            response.status(200).json(quota);
        } catch (error) {
            next(error);
        }
    }

    async redeem(request: Request, response: Response, next: NextFunction): Promise<void> {
        try {
            const userId = request.user?.id;
            if (!userId) {
                response.status(401).json({ message: 'Non authentifié' });
                return;
            }
            const result = await SecretCodeService.redeem(userId, request.body?.code);
            // Toujours 200 pour les cas métier (évite le logout front sur 403).
            response.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }
}

export default new SecretCodeController();
