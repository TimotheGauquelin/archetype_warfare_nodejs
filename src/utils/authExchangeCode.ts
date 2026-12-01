import crypto from 'crypto';
import envVars from '../config/envValidation';

/** Codes d'échange Discord (anti-replay, TTL court). */
const usedJtis = new Map<string, number>();
const EXCHANGE_TTL_MS = 2 * 60 * 1000;

function sign(body: string): string {
    return crypto.createHmac('sha256', envVars.JWT_SECRET).update(body).digest('base64url');
}

function timingSafeEqualStr(a: string, b: string): boolean {
    const bufA = Buffer.from(a);
    const bufB = Buffer.from(b);
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
}

function pruneUsedJtis(now = Date.now()): void {
    for (const [jti, exp] of usedJtis) {
        if (exp <= now) usedJtis.delete(jti);
    }
}

/** Ticket one-time signé contenant le JWT de session (pour cross-origin sans cookie). */
export function createAuthExchangeCode(accessToken: string): string {
    const data = {
        token: accessToken,
        jti: crypto.randomBytes(16).toString('hex'),
        iat: Date.now(),
    };
    const body = Buffer.from(JSON.stringify(data), 'utf8').toString('base64url');
    return `${body}.${sign(body)}`;
}

export function consumeAuthExchangeCode(codeRaw: string): string {
    const parts = String(codeRaw ?? '').split('.');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
        throw new Error('invalid_exchange_code');
    }
    const [body, signature] = parts;
    if (!timingSafeEqualStr(signature, sign(body))) {
        throw new Error('invalid_exchange_signature');
    }

    let parsed: { token?: string; jti?: string; iat?: number };
    try {
        parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as typeof parsed;
    } catch {
        throw new Error('invalid_exchange_payload');
    }

    if (
        typeof parsed.token !== 'string' ||
        !parsed.token ||
        typeof parsed.jti !== 'string' ||
        !parsed.jti ||
        typeof parsed.iat !== 'number'
    ) {
        throw new Error('invalid_exchange_payload');
    }

    const now = Date.now();
    if (now - parsed.iat > EXCHANGE_TTL_MS) {
        throw new Error('expired_exchange_code');
    }

    pruneUsedJtis(now);
    if (usedJtis.has(parsed.jti)) {
        throw new Error('exchange_code_already_used');
    }
    usedJtis.set(parsed.jti, now + EXCHANGE_TTL_MS);

    return parsed.token;
}
