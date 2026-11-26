import { useEffect, useState } from 'react';
import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import type { Status } from '../../types/types.ts';
import styles from '../../styles/sections/ExamplesCatalog.module.scss';
import buttonStyles from '../../styles/ui/Button.module.scss';
import SearchInput from '../ui/SearchInput.tsx';
import Segmented from '../ui/Segmented.tsx';
import CategoriesList from '../ui/CategoriesList.tsx';
import { ExampleCard } from '../ui/ExampleCard.tsx';
import { FetchService } from '../../api/fetchService.ts';


function ExamplesCatalog() {

    const [inputValue, setInputValue] = useState('');
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState<'all' | Status>('all');
    const [category, setCategory] = useState<string | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => setSearch(inputValue.trim()), 300);
        return () => clearTimeout(timer);
    }, [inputValue]);

    const filters = {
        status: status === 'all' ? undefined : status,
        category: category ?? undefined,
        q: search || undefined,
    };

    const { data, isLoading, isError, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
        queryKey: ['examples', filters],
        queryFn: ({ pageParam }) => new FetchService().getExamples({ ...filters, page: pageParam }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.page + 1 : undefined),
        placeholderData: keepPreviousData,
    });

    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: () => new FetchService().getCategories()
    })

    const examples = data?.pages.flatMap((page) => page.items) ?? [];
    const total = data?.pages[0]?.total ?? 0;

    return (
        <section aria-label="Каталог прикладів">
            <div className={styles.filters}>
                <SearchInput value={inputValue} setValue={setInputValue} />
                <Segmented status={status} setStatus={setStatus} />
                <CategoriesList categories={categories} category={category} setCategory={setCategory} />
            </div>

            <p className={styles.count} aria-live="polite">
                {isLoading ? 'Завантаження…' : `Показано ${examples.length} із ${total} прикладів`}
            </p>

            {isError && <p className={styles.message}>Не вдалося завантажити приклади. Оновіть сторінку.</p>}

            {!isLoading && !isError && examples.length === 0 && (
                <p className={styles.message}>Нічого не знайшли. Спробуйте інший запит або приберіть фільтри.</p>
            )}

            <ul className={styles.grid}>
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
