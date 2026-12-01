import { useSearchParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import styles from '../styles/pages/AdminRequestsPage.module.scss';
import segmentedStyles from '../styles/ui/Segmented.module.scss';
import { RequestCard } from '../components/ui/RequestCard.tsx';
import { EmptyState } from '../components/ui/EmptyState.tsx';
import { AdminService } from '../api/adminService.ts';
import type { State } from '../types/submission.ts';

const TABS: { state: State; label: string; empty: string; emptyText: string }[] = [
    { state: 'pending', label: 'Нові', empty: 'Нових заявок немає', emptyText: 'Можна видихнути. Нові заявки з’являться тут.' },
    { state: 'published', label: 'Опубліковані', empty: 'Ще нічого не опубліковано', emptyText: 'Опубліковані приклади з’являться тут.' },
    { state: 'rejected', label: 'Відхилені', empty: 'Відхилених заявок немає', emptyText: 'Сюди потрапляють заявки, які не підійшли.' },
];

export function AdminRequestsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const tab = TABS.find((t) => t.state === searchParams.get('state')) ?? TABS[0];
    const state = tab.state;

    const { data: examples = [], isLoading, isError, refetch } = useQuery({
        queryKey: ['admin', 'examples', state],
        queryFn: () => new AdminService().getExamples(state),
        refetchInterval: 30_000,
    });

    return (
        <div className={styles.page}>
            <title>Заявки — Модерація</title>

            <div className={styles.head}>
                <div className={styles.titleBlock}>
                    <h1>Заявки</h1>
                    <p className={styles.text}>Найновіші зверху. Відкрийте заявку, щоб перевірити й опублікувати.</p>
                </div>

                <div role="group" aria-label="Стан заявок" className={`${segmentedStyles.segmented} ${styles.tabs}`}>
                    {TABS.map((t) => (
                        <button
                            key={t.state}
                            type="button"
                            className={`${segmentedStyles.segment} ${state === t.state ? segmentedStyles.active : ''}`}
                            aria-pressed={state === t.state}
                            onClick={() => setSearchParams(t.state === 'pending' ? {} : { state: t.state })}
                        >
                            {t.label}
                            {state === t.state && !isLoading && ` · ${examples.length}`}
                        </button>
                    ))}
                </div>
            </div>

            {isLoading && <p className={styles.text}>Завантаження…</p>}
            {isError && (
                <EmptyState
                    variant={navigator.onLine ? 'error' : 'offline'}
                    title={navigator.onLine ? 'Не вдалося завантажити заявки' : 'Немає інтернету'}
                    text="Перевірте з’єднання і спробуйте ще раз."
                    actionText="Спробувати ще"
                    onAction={() => refetch()}
                />
            )}
            {!isLoading && !isError && examples.length === 0 && (
                <EmptyState variant="noResults" title={tab.empty} text={tab.emptyText} />
            )}

            <ul className={styles.list}>
                {examples.map((example) => (
                    <li key={example.id}>
                        <RequestCard example={example} />
                    </li>
                ))}
            </ul>
        </div>
    );
}
