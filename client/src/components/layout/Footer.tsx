import { Link } from 'react-router';
import styles from '../../styles/layout/Footer.module.scss';
import logo from '../../assets/logo/ucu-logo-white.svg';

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.about}>
                <img src={logo} alt="Український католицький університет" className={styles.logo} />
                <div className={styles.aboutText}>
                    <p className={styles.credit}>Проєкт студентів УКУ в межах курсу «Інклюзія без ілюзії», 2026.</p>
                    <Link to="/admin" className={styles.adminLink}>Вхід для модераторів</Link>
                </div>
            </div>

            <div className={styles.feedback}>
                <h2 className={styles.title}>Знайшли барʼєр на сайті?</h2>
                <div className={styles.contact}>
                    <a href="mailto:dostupnyi.lviv@proton.me" className={styles.link}>Напишіть команді: dostupnyi.lviv@proton.me</a>
                    <p className={styles.note}>Відповідаємо протягом кількох днів.</p>
                </div>
            </div>
        </footer>
    );
}
