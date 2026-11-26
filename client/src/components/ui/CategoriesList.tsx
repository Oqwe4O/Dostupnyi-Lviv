import styles from '../../styles/ui/CategoriesList.module.scss';
import type { Category } from '../../types/types.ts';

interface CategoriesProps {
    categories: Category[];
    category: string | null;
    setCategory: (category: string | null) => void;
}

function CategoriesList({ categories, category, setCategory }: CategoriesProps) {
    return (
        <div role="group" aria-label="Категорія" className={styles.list}>
            <button
                type="button"
                className={`${styles.chip} ${category === null ? styles.active : ''}`}
                aria-pressed={category === null}
                onClick={() => setCategory(null)}
            >
                Усі категорії
            </button>

            {categories.map((c) => (
                <button
                    key={c.slug}
                    type="button"
                    className={`${styles.chip} ${category === c.slug ? styles.active : ''}`}
                    aria-pressed={category === c.slug}
                    onClick={() => setCategory(c.slug)}
                >
                    {c.name}
                </button>
            ))}
        </div>
    )
}

export default CategoriesList;
