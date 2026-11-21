import styles from '../../styles/ui/ReactionButton.module.scss';
import thumbIcon from '../../assets/icons/thumb.svg';
import thumbActiveIcon from '../../assets/icons/thumb-brand.svg';

interface ReactionButtonProps {
    count: number;
    isActive: boolean;
    onClick: () => void;
}

export function ReactionButton({ count, isActive, onClick }: ReactionButtonProps) {
    return (
        <button
            type="button"
            className={`${styles.reaction} ${isActive ? styles.active : ''}`}
            aria-pressed={isActive}
            onClick={onClick}
        >
            <img src={isActive ? thumbActiveIcon : thumbIcon} alt="" className={styles.icon} />
            <span>Корисно</span>
            <span className={styles.count}>· {count}</span>
        </button>
    );
}
