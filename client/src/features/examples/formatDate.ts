const formatter = new Intl.DateTimeFormat('uk-UA', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
});

export function formatDate(date: string) {
    return formatter.format(new Date(date));
}
