import type { NextFunction, Request, Response } from 'express';
import { createHash, timingSafeEqual } from 'node:crypto';

const digest = (value: string) => createHash('sha256').update(value).digest();

export function basicAuth(user: string, password: string) {
  const expected = digest(`${user}:${password}`);

  return (req: Request, res: Response, next: NextFunction) => {
    const [scheme, encoded = ''] = req.headers.authorization?.split(' ') ?? [];
    const given = digest(Buffer.from(encoded, 'base64').toString());
    if (scheme === 'Basic' && timingSafeEqual(given, expected)) return next();

    res.setHeader('WWW-Authenticate', 'Basic realm="API docs"');
    res.status(401).send('Authentication required');
  };
}
