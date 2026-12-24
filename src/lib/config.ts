import type { ConfigState } from './types';

export function getSystemConfig(): ConfigState {
  const apiKey = import.meta.env.RESEND_API_KEY || process.env.RESEND_API_KEY;
  const toEmail = import.meta.env.ESTIMATE_TO_EMAIL || process.env.ESTIMATE_TO_EMAIL;
  const fromEmail = import.meta.env.RESEND_FROM_EMAIL || process.env.RESEND_FROM_EMAIL;
  const secret = import.meta.env.TIMESTAMP_SECRET || process.env.TIMESTAMP_SECRET;

  const hasEmailConfig = Boolean(
    apiKey && apiKey.trim().length > 0 &&
    toEmail && toEmail.trim().length > 0 &&
    fromEmail && fromEmail.trim().length > 0
  );

  const hasSecurityConfig = Boolean(
    secret && secret.trim().length >= 32
  );

  return {
    isConfigured: hasEmailConfig && hasSecurityConfig,
    hasEmailConfig,
    hasSecurityConfig
  };
}
