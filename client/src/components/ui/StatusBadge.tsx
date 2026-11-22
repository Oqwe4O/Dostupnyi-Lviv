import styles from '../../styles/ui/StatusBadge.module.scss';
import checkIcon from '../../assets/icons/check-white.svg';
import minusIcon from '../../assets/icons/minus-white.svg';
import crossIcon from '../../assets/icons/x-white.svg';
import type { Status } from '../../features/examples/mock';

interface StatusBadgeProps {
    status: Status;
}

const ICONS = { good: checkIcon, partial: minusIcon, bad: crossIcon };
const LABELS = { good: 'Вдале рішення', partial: 'Частково вдале', bad: 'Невдале рішення' };

export function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <span className={`${styles.badge} ${styles[status]}`}>
            <img src={ICONS[status]} alt="" className={styles.icon} />
            {LABELS[status]}
        </span>
    );
}
