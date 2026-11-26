import { useSearchParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import styles from '../styles/pages/AdminRequestsPage.module.scss';
import segmentedStyles from '../styles/ui/Segmented.module.scss';
import { RequestCard } from '../components/ui/RequestCard.tsx';
import { AdminService } from '../api/adminService.ts';
import type { State } from '../types/submission.ts';

const TABS: { state: State; label: string; empty: string }[] = [
    { state: 'pending', label: 'Нові', empty: 'Нових заявок немає. Можна видихнути.' },
    { state: 'published', label: 'Опубліковані', empty: 'Ще нічого не опубліковано.' },
    { state: 'rejected', label: 'Відхилені', empty: 'Відхилених заявок немає.' },
];

export function AdminRequestsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const state = (searchParams.get('state') as State) || 'pending';
    const tab = TABS.find((t) => t.state === state) ?? TABS[0];

    const { data: examples = [], isLoading, isError } = useQuery({
        queryKey: ['admin', 'examples', state],
        queryFn: () => new AdminService().getExamples(state),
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
            {isError && <p className={styles.text}>Не вдалося завантажити заявки. Оновіть сторінку.</p>}
            {!isLoading && !isError && examples.length === 0 && <p className={styles.empty}>{tab.empty}</p>}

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
