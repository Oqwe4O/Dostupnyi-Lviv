const LETTERS: Record<string, string> = {
    а: 'a',
    б: 'b',
    в: 'v',
    г: 'h',
    ґ: 'g',
    д: 'd',
    е: 'e',
    є: 'ie',
    ж: 'zh',
    з: 'z',
    и: 'y',
    і: 'i',
    ї: 'i',
    й: 'i',
    к: 'k',
    л: 'l',
    м: 'm',
    н: 'n',
    о: 'o',
    п: 'p',
    р: 'r',
    с: 's',
    т: 't',
    у: 'u',
    ф: 'f',
    х: 'kh',
    ц: 'ts',
    ч: 'ch',
    ш: 'sh',
    щ: 'shch',
    ь: '',
    ю: 'iu',
    я: 'ia',
};

const FIRST_LETTERS: Record<string, string> = {
    є: 'ye',
    ї: 'yi',
    й: 'y',
    ю: 'yu',
    я: 'ya',
};

export function slugify(text: string) {
    const words = text.toLowerCase().replace(/['’ʼ`]/g, '').split(/[^a-z0-9а-яіїєґ]+/);

    return words
        .filter((word) => word.length > 0)
        .map((word) =>
            [...word].map((letter, i) => (i === 0 && FIRST_LETTERS[letter]) || (LETTERS[letter] ?? letter)).join(''),
        )
        .join('-');
}
