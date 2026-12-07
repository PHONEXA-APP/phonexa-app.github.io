import { isAxiosError } from 'axios';

/** Traduce errores HTTP/red a un mensaje amigable. */
export const describeError = (error: unknown, byStatus: Record<number, string>, fallback: string): string => {
  if (isAxiosError(error)) {
    if (error.response) {
      const status = error.response.status;
      if (byStatus[status]) return byStatus[status];
      if (status >= 500) return 'Error interno del servidor. Intenta de nuevo más tarde.';
      const msg = (error.response.data as { message?: string | string[] } | undefined)?.message;
      if (msg) return Array.isArray(msg) ? msg.join(', ') : String(msg);
    } else {
      return 'No se pudo conectar al servidor. Verifica tu conexión a internet e intenta de nuevo.';
    }
  }
  return fallback;
};
