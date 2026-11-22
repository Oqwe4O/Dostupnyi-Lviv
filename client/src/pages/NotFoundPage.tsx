import { Link } from 'react-router';
import styles from '../styles/pages/NotFoundPage.module.scss';
import buttonStyles from '../styles/ui/Button.module.scss';

export function NotFoundPage() {
    return (
        <div className={styles.page}>
            <title>Сторінку не знайдено — Доступний Львів</title>
            <p className={styles.code} aria-hidden="true">404</p>
            <h1>Такої сторінки немає</h1>
            <p className={styles.text}>
                Можливо, приклад прибрали або посилання надруковане з помилкою. Усі приклади на місці.
            </p>
            <Link to="/" className={`${buttonStyles.button} ${buttonStyles.primary}`}>
                До всіх прикладів
            </Link>
        </div>
    );
}
