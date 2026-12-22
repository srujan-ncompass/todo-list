import { Injectable } from '@nestjs/common';
import { createHash, randomBytes } from 'node:crypto';

@Injectable()
export class TokenService {
  create(ttlMs: number) {
    const token = randomBytes(32).toString('base64url');
    return {
      token,
      tokenHash: this.hash(token),
      expiresAt: new Date(Date.now() + ttlMs),
    };
  }

  // SHA-256, not bcrypt: tokens are high-entropy and must be looked up by hash.
  hash(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }
}
