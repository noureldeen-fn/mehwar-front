import { ApiClientError } from './api-client';

/**
 * Maps an ApiClientError or generic error to an i18n translation key in the 'apiErrors' namespace.
 */
export function getApiErrorTranslationKey(error: unknown): string {
  if (error instanceof ApiClientError) {
    if (error.code && error.code.startsWith('ERR_')) {
      return error.code;
    }
    if (error.status === 400) return 'HTTP_400';
    if (error.status === 404) return 'HTTP_404';
    if (error.status >= 500) return 'HTTP_500';
  }

  return 'default';
}
