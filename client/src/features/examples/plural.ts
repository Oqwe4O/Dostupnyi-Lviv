export function plural(count: number, forms: [string, string, string]) {
    const mod10 = count % 10;
    const mod100 = count % 100;

    if (mod10 === 1 && mod100 !== 11) return forms[0];
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
    return forms[2];
}

const STAT_FORMS: Record<'total' | 'good' | 'partial' | 'bad', [string, string, string]> = {
    total: ['приклад у каталозі', 'приклади в каталозі', 'прикладів у каталозі'],
    good: ['вдале рішення', 'вдалі рішення', 'вдалих рішень'],
    partial: ['частково вдале', 'частково вдалі', 'частково вдалих'],
    bad: ['невдале рішення', 'невдалі рішення', 'невдалих рішень'],
};

export function statLabel(kind: keyof typeof STAT_FORMS, count: number) {
    return plural(count, STAT_FORMS[kind]);
}
