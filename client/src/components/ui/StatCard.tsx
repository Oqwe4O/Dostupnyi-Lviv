import styles from '../../styles/ui/StatCard.module.scss';

interface StatCardProps {
    icon: string;
    value: number;
    label: string;
    variant: 'neutral' | 'good' | 'partial' | 'bad';
}

export function StatCard({ icon, value, label, variant }: StatCardProps) {
    return (
        <div className={styles.statCard}>
            <div className={`${styles.iconWrapper} ${styles[variant]}`}>
                <img src={icon} alt="" className={styles.icon} />
            </div>
            <div>
                <p className={styles.value}>{value}</p>
                <p className={styles.label}>{label}</p>
            </div>
        </div>
    );
}