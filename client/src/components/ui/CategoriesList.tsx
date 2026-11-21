import styles from '../../styles/ui/CategoriesList.module.scss';

interface CategoriesProps {
    categories: string[];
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
                    key={c}
                    type="button"
                    className={`${styles.chip} ${category === c ? styles.active : ''}`}
                    aria-pressed={category === c}
                    onClick={() => setCategory(c)}
                >
                    {c}
                </button>
            ))}
        </div>
    )
}

export default CategoriesList;
