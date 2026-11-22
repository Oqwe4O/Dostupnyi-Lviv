import styles from '../../styles/ui/Notice.module.scss';
import infoIcon from '../../assets/icons/info-blue.svg';
import checkIcon from '../../assets/icons/check-good.svg';

interface NoticeProps {
    title: string;
    text: string;
    variant?: 'info' | 'success';
}

export function Notice({ title, text, variant = 'info' }: NoticeProps) {
    return (
        <div className={`${styles.notice} ${styles[variant]}`}>
            <img src={variant === 'success' ? checkIcon : infoIcon} alt="" className={styles.icon} />
            <div>
                <p className={styles.title}>{title}</p>
                <p className={styles.text}>{text}</p>
            </div>
        </div>
    );
}
