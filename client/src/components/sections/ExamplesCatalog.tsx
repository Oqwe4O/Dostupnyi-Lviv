import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import type { Status } from '../../types/types.ts';
import styles from '../../styles/sections/ExamplesCatalog.module.scss';
import buttonStyles from '../../styles/ui/Button.module.scss';
import SearchInput from '../ui/SearchInput.tsx';
import Segmented from '../ui/Segmented.tsx';
import CategoriesList from '../ui/CategoriesList.tsx';
import { ExampleCard } from '../ui/ExampleCard.tsx';
import { ExampleCardSkeleton } from '../ui/ExampleCardSkeleton.tsx';
import { EmptyState } from '../ui/EmptyState.tsx';
import { FetchService } from '../../api/fetchService.ts';
import { plural } from '../../features/examples/plural.ts';


const STATUSES: Status[] = ['good', 'partial', 'bad'];

function ExamplesCatalog() {

    const [searchParams, setSearchParams] = useSearchParams();
    const statusParam = searchParams.get('status') as Status;
    const status: 'all' | Status = STATUSES.includes(statusParam) ? statusParam : 'all';
    const category = searchParams.get('category');
    const search = searchParams.get('q') ?? '';
    const [inputValue, setInputValue] = useState(search);

    const updateParam = (key: string, value: string | null) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            if (value) next.set(key, value);
            else next.delete(key);
            return next;
        }, { replace: true });
    };

    const setStatus = (value: 'all' | Status) => updateParam('status', value === 'all' ? null : value);
    const setCategory = (value: string | null) => updateParam('category', value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchParams((prev) => {
                const next = new URLSearchParams(prev);
                const q = inputValue.trim();
                if (q) next.set('q', q);
                else next.delete('q');
                return next;
            }, { replace: true });
        }, 300);
        return () => clearTimeout(timer);
    }, [inputValue, setSearchParams]);

    const filters = {
        status: status === 'all' ? undefined : status,
        category: category ?? undefined,
        q: search || undefined,
    };

    const { data, isLoading, isError, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
        queryKey: ['examples', filters],
        queryFn: ({ pageParam }) => new FetchService().getExamples({ ...filters, page: pageParam }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.page + 1 : undefined),
        placeholderData: keepPreviousData,
        retry: 1,
        refetchInterval: 30_000,
    });

    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: () => new FetchService().getCategories()
    })

    const examples = data?.pages.flatMap((page) => page.items) ?? [];
    const total = data?.pages[0]?.total ?? 0;
    const hasFilters = status !== 'all' || category !== null || search !== '';

    const resetFilters = () => {
        setInputValue('');
        setSearchParams({}, { replace: true });
    };

    return (
        <section aria-label="Каталог прикладів">
            <div className={styles.filters}>
                <SearchInput value={inputValue} setValue={setInputValue} />
                <Segmented status={status} setStatus={setStatus} />
                <CategoriesList categories={categories} category={category} setCategory={setCategory} />
            </div>

            <p className={styles.count} aria-live="polite">
                {isLoading && 'Завантаження…'}
                {!isLoading && !isError && `Знайдено ${total} ${plural(total, ['приклад', 'приклади', 'прикладів'])}`}
                {!isLoading && !isError && examples.length < total && `, показано ${examples.length}`}
            </p>

            {isError && examples.length === 0 && !navigator.onLine && (
                <EmptyState
                    variant="offline"
                    title="Немає інтернету"
                    text="Підключіться до мережі, і ми одразу покажемо приклади."
                    actionText="Оновити сторінку"
                    onAction={() => refetch()}
                />
            )}

            {isError && examples.length === 0 && navigator.onLine && (
                <EmptyState
                    variant="error"
                    title="Не вдалося завантажити приклади"
                    text="Можливо, проблема зі з’єднанням. Дані нікуди не зникли."
                    actionText="Спробувати ще"
                    onAction={() => refetch()}
                />
            )}

            {!isLoading && !isError && examples.length === 0 && hasFilters && (
                <EmptyState
                    variant="noResults"
                    title="Нічого не знайшли"
                    text="Спробуйте іншу категорію або скиньте фільтри."
                    actionText="Скинути фільтри"
                    onAction={resetFilters}
                />
            )}

            {!isLoading && !isError && examples.length === 0 && !hasFilters && (
                <EmptyState
                    variant="noResults"
                    title="Тут поки порожньо"
                    text="Приклади з’являться, щойно ми перевіримо перші заявки. Можете запропонувати свій."
                />
            )}

            <ul className={styles.grid}>
                {isLoading && [1, 2, 3, 4, 5, 6].map((n) => (
                    <li key={n}>
                        <ExampleCardSkeleton />
                    </li>
                ))}
                {examples.map((ex) => (
                    <li key={ex.id}>
                        <ExampleCard example={ex} />
                    </li>
                ))}
            </ul>

            {hasNextPage && (
                <div className={styles.more}>
                    <button
                        type="button"
                        className={`${buttonStyles.button} ${buttonStyles.secondary}`}
                        disabled={isFetchingNextPage}
                        onClick={() => fetchNextPage()}
                    >
                        {isFetchingNextPage ? 'Завантажуємо…' : 'Показати ще'}
                    </button>
                </div>
            )}
        </section>
    )
}

export default ExamplesCatalog;
