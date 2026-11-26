import styles from '../../styles/ui/Skeleton.module.scss';

export function ExampleSkeleton() {
    return (
        <div className={styles.page} role="status">
            <span className="visually-hidden">Завантажуємо приклад…</span>
            <div className={styles.layout} aria-hidden="true">
                <span className={`${styles.block} ${styles.pagePhoto}`} />
                <div className={styles.column}>
                    <span className={`${styles.block} ${styles.badge}`} />
                    <span className={`${styles.block} ${styles.overline}`} />
                    <span className={`${styles.block} ${styles.heading}`} />
                    <span className={`${styles.block} ${styles.line}`} />
                    <span className={`${styles.block} ${styles.lineMedium}`} />
                    <span className={`${styles.block} ${styles.button}`} />
                </div>
            </div>
        </div>
    );
}
