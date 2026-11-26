import { useNavigate } from 'react-router';
import styles from '../styles/pages/AboutPage.module.scss';
import { Button } from '../components/ui/Button.tsx';
import { useStats } from '../hooks/useStats.ts';
import { statLabel } from '../features/examples/plural.ts';
import plusIcon from '../assets/icons/plus-white.svg';

export function AboutPage() {
    const navigate = useNavigate();
    const stats = useStats();

    return (
        <div className={styles.page}>
            <title>Про проєкт — Доступний Львів</title>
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
                    Будь-хто може запропонувати приклад через форму на сайті: фото, адреса і кілька
                    відповідей «так / ні» про вхід. Ми перевіряємо заявку, пишемо опис фото і публікуємо.
                    Інші можуть позначити приклад як корисний.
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
                    <li><span className={styles.statValue}>{stats.total}</span> {statLabel('total', stats.total)}</li>
                    <li><span className={styles.statValue}>{stats.good}</span> {statLabel('good', stats.good)}</li>
                    <li><span className={styles.statValue}>{stats.partial}</span> {statLabel('partial', stats.partial)}</li>
                    <li><span className={styles.statValue}>{stats.bad}</span> {statLabel('bad', stats.bad)}</li>
                </ul>
            </aside>
        </div>
    );
}
