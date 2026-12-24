const APPROVED_ORIGINS = [
  'http://localhost:4321',
  'http://localhost:3000',
  'http://127.0.0.1:4321',
  'http://127.0.0.1:3000',
  'https://apex-landscape-demo.vercel.app'
];

export function verifyRequestOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (origin) {
    try {
      const parsed = new URL(origin);
      return APPROVED_ORIGINS.includes(`${parsed.protocol}//${parsed.host}`);
    } catch {
      return false;
    }
  }

  const referer = request.headers.get('referer');
  if (referer) {
    try {
      const parsed = new URL(referer);
      return APPROVED_ORIGINS.includes(`${parsed.protocol}//${parsed.host}`);
    } catch {
      return false;
    }
  }

  return false;
}
