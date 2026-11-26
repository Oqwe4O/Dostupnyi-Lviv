import styles from '../../styles/ui/EmptyState.module.scss';
import buttonStyles from '../../styles/ui/Button.module.scss';
import searchIcon from '../../assets/icons/search-muted.svg';
import alertIcon from '../../assets/icons/alert-bad.svg';
import wifiOffIcon from '../../assets/icons/wifi-off-muted.svg';

interface EmptyStateProps {
    variant: 'noResults' | 'error' | 'offline';
    title: string;
    text: string;
    actionText?: string;
    onAction?: () => void;
}

const ICONS = { noResults: searchIcon, error: alertIcon, offline: wifiOffIcon };

export function EmptyState({ variant, title, text, actionText, onAction }: EmptyStateProps) {
    return (
        <div className={styles.empty} role={variant === 'noResults' ? 'status' : 'alert'}>
            <span className={`${styles.iconWrap} ${styles[variant]}`}>
                <img src={ICONS[variant]} alt="" className={styles.icon} />
            </span>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.text}>{text}</p>
            {actionText && onAction && (
                <button
                    type="button"
                    className={`${buttonStyles.button} ${variant === 'error' ? buttonStyles.primary : buttonStyles.secondary}`}
                    onClick={onAction}
                >
                    {actionText}
                </button>
            )}
        </div>
    );
}
