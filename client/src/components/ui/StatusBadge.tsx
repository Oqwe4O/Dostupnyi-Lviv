import styles from '../../styles/ui/StatusBadge.module.scss';
import checkIcon from '../../assets/icons/check-white.svg';
import crossIcon from '../../assets/icons/x-white.svg';

interface StatusBadgeProps {
    status: 'good' | 'bad';
}

export function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <span className={`${styles.badge} ${styles[status]}`}>
            <img src={status === 'good' ? checkIcon : crossIcon} alt="" className={styles.icon} />
            {status === 'good' ? 'Вдале рішення' : 'Невдале рішення'}
        </span>
    );
}
