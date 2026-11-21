import styles from '../../styles/ui/Button.module.scss';

interface ButtonProps {
    variant: 'primary' | 'secondary' | 'ghost';
    text: string;
    icon?: string;
    disabled?: boolean;
    onClick?: () => void;
}

export function Button({ variant, text, icon, disabled, onClick }: ButtonProps) {
    return (
        <button
            type="button"
            className={`${styles.button} ${styles[variant]}`}
            disabled={disabled}
            onClick={onClick}
        >
            {icon && <img src={icon} alt="" className={styles.icon} />}
            <span>{text}</span>
        </button>
    );
}
