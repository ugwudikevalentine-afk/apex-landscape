import { createHmac, timingSafeEqual } from 'node:crypto';

export function generateTimestampToken(secret: string): string {
  const timestamp = Date.now().toString();
  const hmac = createHmac('sha256', secret);
  hmac.update(timestamp);
  const signature = hmac.digest('hex');
  return `${timestamp}.${signature}`;
}

export function verifyTimestampToken(token: string, secret: string, maxAgeMs = 7200000, minAgeMs = 3000): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [timestampStr, signature] = parts;
  const timestamp = parseInt(timestampStr, 10);
  if (Number.isNaN(timestamp)) return false;

  const now = Date.now();
  if (timestamp > now) return false;
  const age = now - timestamp;
  if (age < minAgeMs) return false;
  if (age > maxAgeMs) return false;

  const hmac = createHmac('sha256', secret);
  hmac.update(timestampStr);
  const expectedSignature = hmac.digest('hex');

  const sigBuffer = Buffer.from(signature, 'hex');
  const expectedBuffer = Buffer.from(expectedSignature, 'hex');

  if (sigBuffer.length !== expectedBuffer.length) return false;
  return timingSafeEqual(sigBuffer, expectedBuffer);
}
