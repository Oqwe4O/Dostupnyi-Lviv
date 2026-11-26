import { formatPhone, toContactsPayload } from './contacts.ts';
import type { CheckValue } from '../../types/types.ts';
import type { AdminExample, CheckKey, ExampleUpdate, State } from '../../types/submission.ts';

export const STATE_LABELS: Record<State, string> = {
    pending: 'Нова заявка',
    published: 'Опубліковано',
    rejected: 'Відхилено',
    hidden: 'Приховано',
};

const CHECK_KEYS: CheckKey[] = ['entrance', 'handrails', 'width', 'threshold', 'door', 'callButton'];

export function toForm(example: AdminExample) {
    return {
        altText: example.altText ?? '',
        title: example.title,
        categoryId: String(example.categoryId),
        address: example.address,
        description: example.description,
        website: example.website ?? '',
        instagram: example.instagram ?? '',
        phone: formatPhone(example.phone ?? ''),
        checks: Object.fromEntries(CHECK_KEYS.map((key) => [key, example[key]])) as Record<CheckKey, CheckValue>,
    };
}

export type ModerationForm = ReturnType<typeof toForm>;

export function toPayload(form: ModerationForm): ExampleUpdate {
    return {
        altText: form.altText.trim() || null,
        title: form.title.trim(),
        categoryId: Number(form.categoryId),
        address: form.address.trim(),
        description: form.description.trim(),
        ...toContactsPayload(form),
        ...form.checks,
    };
}

export function adminListUrl(state: State) {
    return state === 'pending' ? '/admin' : `/admin?state=${state}`;
}
