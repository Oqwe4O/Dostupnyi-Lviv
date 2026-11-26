import { useNavigate } from 'react-router';
import styles from '../styles/pages/AboutPage.module.scss';
import { Button } from '../components/ui/Button.tsx';
import { useStats } from '../hooks/useStats.ts';
import plusIcon from '../assets/icons/plus-white.svg';

export function AboutPage() {
    const navigate = useNavigate();
    const stats = useStats();

    return (
        <div className={styles.page}>
            <article className={styles.article}>
                <p className={styles.overline}>Про проєкт</p>
                <h1>Бачити барʼєри, щоб їх прибирати</h1>
                <p>
                    Ми студенти УКУ, і цей сайт наш практичний проєкт з курсу «Інклюзія без ілюзії».
                    На заняттях ми пройшлися центром Львова і побачили, як по-різному місто зустрічає
                    людей з інвалідністю: десь зашліфували бруківку, а десь пандус такий, що ним
                    неможливо користуватися.
                </p>

                <h2>Навіщо це</h2>
                <p>
                    Хороші рішення варто повторювати, погані виправляти. Каталог показує обидва,
                    з фото й адресою, щоб бізнес і місто бачили конкретні приклади.
                </p>

                <h2>Як це працює</h2>
                <p>
                    Будь-хто надсилає приклад через Google Форму. Ми перевіряємо заявку, пишемо опис
                    фото і публікуємо. Інші можуть позначити приклад як корисний.
                </p>

                <h2>Як ми пишемо</h2>
                <p>
                    Говоримо про людей, а не про діагнози: «людина з інвалідністю», «людина на кріслі
                    колісному». Без жалю й без героїзації.
                </p>
            </article>

            <aside className={styles.aside} aria-labelledby="join-title">
                <h2 id="join-title">Хочете долучитися?</h2>
                <p className={styles.asideText}>
                    Сфотографуйте вдалий або невдалий приклад у своєму районі. Це займає 2 хвилини.
                </p>
                <Button variant="primary" text="Запропонувати приклад" icon={plusIcon} onClick={() => navigate('/add')} />

                <ul className={styles.stats}>
                    <li><span className={styles.statValue}>{stats.total}</span> прикладів у каталозі</li>
                    <li><span className={styles.statValue}>{stats.good}</span> вдалих рішень</li>
                    <li><span className={styles.statValue}>{stats.partial}</span> частково вдалих</li>
                    <li><span className={styles.statValue}>{stats.bad}</span> невдалих рішень</li>
                </ul>
            </aside>
        </div>
    );
}
