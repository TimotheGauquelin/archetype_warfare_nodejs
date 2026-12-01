import { SecretCode, SecretCodeAttempt } from '../models/relations';
import MedalService, { AwardedMedal } from './MedalService';
import QuizService from './QuizService';

const MAX_ATTEMPTS_PER_DAY = 3;
export const LIBERATION_MEDAL_CODE = 'SECRET_JINN_LIBERATION';

export type SecretCodeQuota = {
    maxAttempts: number;
    attemptsUsed: number;
    remainingAttempts: number;
    attemptDate: string;
    liberated: boolean;
};

export type SecretCodeRedeemResult = {
    status: 'success' | 'wrong_code' | 'already_owned' | 'quota_exceeded';
    messageFr?: string;
    messageEn?: string;
    kind?: 'liberation' | 'secret';
    medal?: AwardedMedal | null;
    quota: SecretCodeQuota;
};

class SecretCodeService {
    static normalizeCode(raw: unknown): string {
        return String(raw ?? '')
            .normalize('NFKC')
            .trim()
            .replace(/\s+/g, ' ')
            .toLowerCase();
    }

    static async isLiberated(userId: string): Promise<boolean> {
        return MedalService.userHasMedalCode(userId, LIBERATION_MEDAL_CODE);
    }

    static async getQuota(userId: string): Promise<SecretCodeQuota> {
        const attemptDate = QuizService.todayDateString();
        const [attemptsUsed, liberated] = await Promise.all([
            SecretCodeAttempt.count({
                where: { user_id: userId, attempt_date: attemptDate },
            }),
            this.isLiberated(userId),
        ]);
        return {
            maxAttempts: MAX_ATTEMPTS_PER_DAY,
            attemptsUsed,
            remainingAttempts: Math.max(0, MAX_ATTEMPTS_PER_DAY - attemptsUsed),
            attemptDate,
            liberated,
        };
    }

    private static isCodeCurrentlyActive(row: SecretCode, now = new Date()): boolean {
        if (!row.active) return false;
        if (row.starts_at && row.starts_at.getTime() > now.getTime()) return false;
        if (row.ends_at && row.ends_at.getTime() < now.getTime()) return false;
        return true;
    }

    private static isLiberationCode(row: SecretCode): boolean {
        return String(row.kind) === 'liberation';
    }

    private static async findActiveByNormalized(
        codeNormalized: string
    ): Promise<SecretCode | null> {
        if (!codeNormalized) return null;
        const row = await SecretCode.findOne({
            where: { code_normalized: codeNormalized },
        });
        if (!row || !this.isCodeCurrentlyActive(row)) return null;
        return row;
    }

    private static async recordFailedAttempt(
        userId: string,
        attemptDate: string
    ): Promise<SecretCodeQuota> {
        await SecretCodeAttempt.create({
            user_id: userId,
            attempt_date: attemptDate,
            success: false,
            secret_code_id: null,
        });
        return this.getQuota(userId);
    }

    static async redeem(
        userId: string,
        rawCode: unknown
    ): Promise<SecretCodeRedeemResult> {
        const codeNormalized = this.normalizeCode(rawCode);
        const quota = await this.getQuota(userId);
        const matched = await this.findActiveByNormalized(codeNormalized);

        // Secrets inutilisables tant que La Jinn n'est pas libérée.
        const usableMatch =
            matched &&
            (this.isLiberationCode(matched) || quota.liberated)
                ? matched
                : null;

        if (usableMatch) {
            const alreadyOwned = await MedalService.userHasMedalCode(
                userId,
                usableMatch.medal_code
            );
            if (alreadyOwned) {
                return {
                    status: 'already_owned',
                    messageFr: usableMatch.message_fr,
                    messageEn: usableMatch.message_en,
                    kind: this.isLiberationCode(usableMatch)
                        ? 'liberation'
                        : 'secret',
                    medal: null,
                    quota,
                };
            }
        }

        if (quota.remainingAttempts <= 0) {
            return {
                status: 'quota_exceeded',
                quota,
            };
        }

        if (!usableMatch) {
            const nextQuota = await this.recordFailedAttempt(
                userId,
                quota.attemptDate
            );
            return {
                status: 'wrong_code',
                quota: nextQuota,
            };
        }

        await SecretCodeAttempt.create({
            user_id: userId,
            attempt_date: quota.attemptDate,
            success: true,
            secret_code_id: usableMatch.id,
        });

        const medal = await MedalService.awardByCode(
            userId,
            usableMatch.medal_code
        );
        const nextQuota = await this.getQuota(userId);

        return {
            status: 'success',
            messageFr: usableMatch.message_fr,
            messageEn: usableMatch.message_en,
            kind: this.isLiberationCode(usableMatch) ? 'liberation' : 'secret',
            medal,
            quota: nextQuota,
        };
    }
}

export default SecretCodeService;
