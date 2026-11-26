import { isAxiosError } from 'axios';

export function getErrorMessage(error: unknown, fallback: string) {
    if (!isAxiosError(error)) return fallback;

    if (error.response?.status === 429) return 'Забагато спроб. Спробуйте трохи згодом.';

    const message = error.response?.data?.message;
    if (Array.isArray(message)) return message[0] ?? fallback;

    return typeof message === 'string' ? message : fallback;
}
