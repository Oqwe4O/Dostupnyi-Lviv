import { CHECKS } from './data.ts';
import { toContactsPayload, validateContacts } from './contacts.ts';
import { plural } from './plural.ts';
import type { CheckValue } from '../../types/types.ts';
import type { CheckKey, NewExample } from '../../types/submission.ts';

export type Checks = Record<CheckKey, CheckValue | null>;

export type SuggestForm = {
    photoUrl: string;
    photos: string[];
    title: string;
    categoryId: string;
    address: string;
    description: string;
    website: string;
    instagram: string;
    phone: string;
    checks: Checks;
};

export type FormErrors = Record<string, string | undefined>;

export const EMPTY_FORM: SuggestForm = {
    photoUrl: '',
    photos: [],
    title: '',
    categoryId: '',
    address: '',
    description: '',
    website: '',
    instagram: '',
    phone: '',
    checks: { entrance: null, handrails: null, width: null, threshold: null, door: null, callButton: null },
};

export function validatePlace(values: { title: string; categoryId: string; address: string; description: string }) {
    const errors: FormErrors = {};

    if (!values.title.trim()) errors.title = 'Вкажіть назву місця';
    if (!values.categoryId) errors.categoryId = 'Оберіть категорію зі списку';
    if (!values.address.trim()) errors.address = 'Вкажіть адресу';
    if (!values.description.trim()) errors.description = 'Опишіть, що саме вдале чи невдале';

    return errors;
}

export function validate(form: SuggestForm) {
    const errors: FormErrors = {};

    if (!form.photoUrl) errors.photoUrl = 'Додайте фото місця';

    for (const check of CHECKS) {
        if (!form.checks[check.key as CheckKey]) errors[check.key] = 'Оберіть одну з відповідей';
    }

    return { ...errors, ...validatePlace(form), ...validateContacts(form) };
}

export function toPayload(form: SuggestForm): NewExample {
    return {
        photoUrl: form.photoUrl,
        photos: form.photos,
        title: form.title.trim(),
        categoryId: Number(form.categoryId),
        address: form.address.trim(),
        description: form.description.trim(),
        ...toContactsPayload(form),
        ...(form.checks as Record<CheckKey, CheckValue>),
    };
}

export function fieldsWord(count: number) {
    return plural(count, ['поле', 'поля', 'полів']);
}
