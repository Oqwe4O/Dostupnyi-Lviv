import styles from '../../styles/ui/Skeleton.module.scss';

export function ExampleCardSkeleton() {
    return (
        <div className={styles.card} aria-hidden="true">
            <span className={`${styles.block} ${styles.cardPhoto}`} />
            <div className={styles.cardBody}>
                <span className={`${styles.block} ${styles.overline}`} />
                <span className={`${styles.block} ${styles.title}`} />
                <span className={`${styles.block} ${styles.line}`} />
                <span className={`${styles.block} ${styles.lineMedium}`} />
                <span className={`${styles.block} ${styles.lineShort}`} />
                <span className={`${styles.block} ${styles.button}`} />
            </div>
        </div>
    );
}
