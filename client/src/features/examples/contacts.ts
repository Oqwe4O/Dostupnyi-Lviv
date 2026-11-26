import type { FormErrors } from './suggestForm.ts';

export type ContactValues = {
    website: string;
    instagram: string;
    phone: string;
};

const INSTAGRAM_RE = /^(?!\.)(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9._]{1,30}$/;

export function formatInstagram(value: string) {
    return value.replace(/[@\s]/g, '').toLowerCase().slice(0, 30);
}

export function withCity(address: string) {
    return /львів/i.test(address) ? address : `${address}, Львів`;
}

export function displayPhone(phone: string) {
    return `+380 ${formatPhone(phone)}`;
}

export function formatPhone(value: string) {
    let digits = value.replace(/\D/g, '');

    if (digits.startsWith('380')) digits = digits.slice(3);
    else if (digits.startsWith('0')) digits = digits.slice(1);

    digits = digits.slice(0, 9);

    return [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7, 9)].filter(Boolean).join(' ');
}

function toWebsiteUrl(value: string) {
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function isValidWebsite(value: string) {
    try {
        const url = new URL(toWebsiteUrl(value));
        return url.hostname.includes('.') && !url.hostname.endsWith('.');
    } catch {
        return false;
    }
}

export function validateContacts(values: ContactValues) {
    const errors: FormErrors = {};
    const website = values.website.trim();
    const phoneDigits = values.phone.replace(/\D/g, '');

    if (website && !isValidWebsite(website)) errors.website = 'Вкажіть адресу сайту, напр. apteka.ua';
    if (values.instagram && !INSTAGRAM_RE.test(values.instagram)) {
        errors.instagram = 'Лише латинські літери, цифри, крапка й _';
    }
    if (phoneDigits && phoneDigits.length !== 9) errors.phone = 'Номер має містити 9 цифр після +380';

    return errors;
}

export function toContactsPayload(values: ContactValues) {
    const website = values.website.trim();
    const phoneDigits = values.phone.replace(/\D/g, '');

    return {
        website: website ? toWebsiteUrl(website) : null,
        instagram: values.instagram || null,
        phone: phoneDigits ? `+380${phoneDigits}` : null,
    };
}
