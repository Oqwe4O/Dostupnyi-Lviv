import { Link, NavLink } from 'react-router';
import styles from '../../styles/layout/Header.module.scss';
import buttonStyles from '../../styles/ui/Button.module.scss';
import logo from '../../assets/logo/ucu-logo.svg';
import emblem from '../../assets/logo/ucu-emblem.svg';
import plusIcon from '../../assets/icons/plus-white.svg';

export function Header() {
    return (
        <header className={styles.header}>
            <a href="#main" className={styles.skipLink}>Перейти до змісту</a>

            <Link to="/" className={styles.brand}>
                <picture>
                    <source media="(max-width: 768px)" srcSet={emblem} />
                    <img src={logo} alt="Український католицький університет" className={styles.logo} />
                </picture>
                <span className={styles.divider} />
                <span className={styles.title}>Доступний Львів</span>
            </Link>

            <nav aria-label="Основна навігація">
                <ul className={styles.list}>
                    <li className={styles.desktopOnly}>
                        <NavLink to="/examples" className={styles.link}>Приклади</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" className={styles.link}>Про проєкт</NavLink>
                    </li>
                    <li className={styles.desktopOnly}>
                        <NavLink to="/accessibility" className={styles.link}>Доступність сайту</NavLink>
                    </li>
                    <li className={styles.desktopOnly}>
                        <Link to="/add" className={`${buttonStyles.button} ${buttonStyles.primary} ${styles.cta}`}>
                            <img src={plusIcon} alt="" className={buttonStyles.icon} />
                            <span>Запропонувати приклад</span>
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
