import { useNavigate } from 'react-router';
import styles from '../styles/pages/CriteriaPage.module.scss';
import { StatusBadge } from '../components/ui/StatusBadge.tsx';
import { Notice } from '../components/ui/Notice.tsx';
import { Button } from '../components/ui/Button.tsx';
import { CHECKS } from '../features/examples/data';


export function CriteriaPage() {
    const navigate = useNavigate();

    return (
        <div className={styles.page}>
            <title>Як ми оцінюємо — Доступний Львів</title>
            <div className={styles.intro}>
                <p className={styles.overline}>Як оцінюємо</p>
                <h1>Як визначається, вдалий приклад чи ні</h1>
                <p className={styles.lead}>
                    Кожен приклад у каталозі позначено як вдалий, частково вдалий або невдалий.
                    Нижче ознаки, за якими це вирішується. Цифри з будівельних норм наведено для
                    довідки: на місці нічого міряти не потрібно.
                </p>
            </div>

            <section className={styles.section} aria-labelledby="status-title">
                <h2 id="status-title">Три статуси</h2>
                <div className={styles.statusGrid}>
                    <div className={styles.card}>
                        <StatusBadge status="good" />
                        <p className={styles.statusText}>
                            Людина на кріслі колісному чи з дитячим візком може потрапити всередину
                            сама, без сторонньої допомоги.
                        </p>
                    </div>
                    <div className={styles.card}>
                        <StatusBadge status="partial" />
                        <p className={styles.statusText}>
                            Потрапити всередину можна, але з труднощами: високий поріг, важкі двері,
                            немає поручнів тощо.
                        </p>
                    </div>
                    <div className={styles.card}>
                        <StatusBadge status="bad" />
                        <p className={styles.statusText}>
                            Потрапити всередину без допомоги неможливо: сходи без пандуса, надто
                            крутий пандус, вузькі двері тощо.
                        </p>
                    </div>
                </div>
                <div className={styles.rule}>
                    <h3>Як рахується статус</h3>
                    <ul>
                        <li>
                            Якщо не виконано <strong>ключову</strong> ознаку (немає входу без сходинок
                            або проходи надто вузькі), приклад невдалий, навіть коли решта в нормі.
                        </li>
                        <li>
                            Інакше дивимось, скільки ознак виконано. Ті, що не стосуються місця
                            (наприклад, поручні там, де немає пандуса), не рахуємо.
                        </li>
                        <li>Від 80 % — вдале, від 50 % — частково вдале, менше 50 % — невдале.</li>
                    </ul>
                </div>
                <p className={styles.note}>
                    Статус ставить команда курсу, коли переглядає фото і відповіді у формі.
                </p>
            </section>

            <section className={styles.section} aria-labelledby="checks-title">
                <h2 id="checks-title">Що перевіряємо</h2>
                <ul className={styles.checks}>
                    {CHECKS.map((check) => (
                        <li key={check.key} className={styles.card}>
                            <div className={styles.checkTitle}>
                                <h3>{check.title}</h3>
                                {check.critical && <span className={styles.critical}>ключова</span>}
                            </div>
                            <p className={styles.question}>{check.question}</p>
                            <p className={styles.norm}>{check.norm}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <Notice
                title="Норми з ДБН В.2.2-40:2018 «Інклюзивність будівель і споруд» (зі змінами № 1–3)"
                text="Тут спрощено лише вимоги до входу в будівлю."
            />

            <div className={styles.cta}>
                <p>Знаєте вдалий чи невдалий приклад?</p>
                <Button variant="secondary" text="Запропонувати приклад" onClick={() => navigate('/add')} />
            </div>
        </div>
    );
}
