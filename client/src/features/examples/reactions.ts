const DEVICE_KEY = 'deviceId';
const REACTED_KEY = 'reactedExamples';

function createId() {
    if (crypto.randomUUID) return crypto.randomUUID();

    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');

    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function getDeviceId() {
    try {
        const saved = localStorage.getItem(DEVICE_KEY);
        if (saved) return saved;

        const id = createId();
        localStorage.setItem(DEVICE_KEY, id);
        return id;
    } catch {
        return createId();
    }
}

function getReacted(): number[] {
    try {
        return JSON.parse(localStorage.getItem(REACTED_KEY) ?? '[]');
    } catch {
        return [];
    }
}

export function isReacted(id: number) {
    return getReacted().includes(id);
}

function saveReacted(ids: number[]) {
    try {
        localStorage.setItem(REACTED_KEY, JSON.stringify(ids));
    } catch {
        return;
    }
}

export function markReacted(id: number) {
    saveReacted([...new Set([...getReacted(), id])]);
}

export function unmarkReacted(id: number) {
    saveReacted(getReacted().filter((reactedId) => reactedId !== id));
}
