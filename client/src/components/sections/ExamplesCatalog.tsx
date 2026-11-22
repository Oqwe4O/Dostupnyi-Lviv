import { useState } from 'react';
import { mockExamples } from '../../features/examples/mock';
import type { Status } from '../../features/examples/mock';
import { CATEGORIES } from '../../features/examples/data';
import styles from '../../styles/sections/ExamplesCatalog.module.scss';
import SearchInput from '../ui/SearchInput.tsx';
import Segmented from '../ui/Segmented.tsx';
import CategoriesList from '../ui/CategoriesList.tsx';
import { ExampleCard } from '../ui/ExampleCard.tsx';


function ExamplesCatalog() {

    const [inputValue, setInputValue] = useState('');
    const [status, setStatus] = useState<'all' | Status>('all');
    const [category, setCategory] = useState<string | null>(null);

    // Заглушка
    const examples = mockExamples;
    const search = inputValue.trim().toLowerCase();

    const visible = examples.filter((ex) => {
        if (status !== 'all' && ex.status !== status) return false;
        if (category !== null && ex.category !== category) return false;
        if (search && !`${ex.title} ${ex.address}`.toLowerCase().includes(search)) return false;
        return true;
    });

    return (
        <section aria-label="Каталог прикладів">
            <div className={styles.filters}>
                <SearchInput value={inputValue} setValue={setInputValue} />
                <Segmented status={status} setStatus={setStatus} />
                <CategoriesList categories={CATEGORIES} category={category} setCategory={setCategory} />
            </div>

            <p className={styles.count} aria-live="polite">
                Показано {visible.length} із {examples.length} прикладів
            </p>

            <ul className={styles.grid}>
                {visible.map((ex) => (
                    <li key={ex.id}>
                        <ExampleCard example={ex} />
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default ExamplesCatalog;
