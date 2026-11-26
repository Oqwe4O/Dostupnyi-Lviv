import { Link } from 'react-router';
import styles from '../../styles/sections/SuggestSent.module.scss';
import buttonStyles from '../../styles/ui/Button.module.scss';
import checkIcon from '../../assets/icons/check-good.svg';
import plusIcon from '../../assets/icons/plus.svg';

interface SuggestSentProps {
    onReset: () => void;
}

export function SuggestSent({ onReset }: SuggestSentProps) {
    return (
        <div className={styles.sent}>
            <title>Заявку надіслано — Доступний Львів</title>
            <span className={styles.icon}>
                <img src={checkIcon} alt="" />
            </span>
            <h1>Дякуємо! Заявку надіслано</h1>
            <p className={styles.text}>
                Ми перевіримо її протягом кількох днів. Якщо все гаразд, приклад з’явиться в каталозі.
            </p>
            <div className={styles.actions}>
                <Link to="/" className={`${buttonStyles.button} ${buttonStyles.primary}`}>До каталогу</Link>
                <button type="button" className={`${buttonStyles.button} ${buttonStyles.secondary}`} onClick={onReset}>
                    <img src={plusIcon} alt="" className={buttonStyles.icon} />
                    <span>Запропонувати ще один</span>
                </button>
            </div>
        </div>
    );
}
