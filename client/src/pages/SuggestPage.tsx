import { Link } from 'react-router';
import styles from '../styles/pages/SuggestPage.module.scss';
import buttonStyles from '../styles/ui/Button.module.scss';
import { BackLink } from '../components/ui/BackLink.tsx';
import { Notice } from '../components/ui/Notice.tsx';
import externalIcon from '../assets/icons/external-white.svg';
import imageIcon from '../assets/icons/image-muted.svg';

// Заглушка
const GOOGLE_FORM_URL = 'https://forms.gle/';

const STEPS = [
    { title: 'Сфотографуйте місце', text: 'Покажіть вхід повністю: сходи, пандус, двері, поручні.' },
    { title: 'Заповніть коротку форму', text: 'Назва, адреса і кілька відповідей «так / ні» про вхід. Міряти нічого не треба.' },
    { title: 'Ми перевіримо і додамо', text: 'Команда курсу переглядає заявки і публікує їх протягом кількох днів.' },
];

export function SuggestPage() {
    return (
        <div className={styles.page}>
            <title>Запропонувати приклад — Доступний Львів</title>

            <BackLink to="/" text="Усі приклади" />

            <div className={styles.layout}>
                <div className={styles.main}>
                    <h1>Запропонувати приклад</h1>
                    <p className={styles.lead}>
                        Бачите вдалий пандус чи вхід, куди неможливо потрапити? Поділіться, і інші
                        дізнаються про це місце.
                    </p>

                    <ol className={styles.steps}>
                        {STEPS.map((step, index) => (
                            <li key={step.title} className={styles.step}>
                                <span className={styles.number} aria-hidden="true">{index + 1}</span>
                                <div>
                                    <h2 className={styles.stepTitle}>{step.title}</h2>
                                    <p className={styles.stepText}>{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <Notice title="Відкриється Google Форма" text="Заповнення займає близько 2 хвилин." />

                    <a
                        href={GOOGLE_FORM_URL}
                        target="_blank"
                        rel="noreferrer"
                        className={`${buttonStyles.button} ${buttonStyles.primary} ${styles.formButton}`}
                    >
                        <img src={externalIcon} alt="" className={buttonStyles.icon} />
                        <span>Відкрити Google Форму</span>
                        <span className="visually-hidden">(відкриється в новій вкладці)</span>
                    </a>

                    <p className={styles.criteriaLink}>
                        Не знаєте, на що дивитися на місці? <Link to="/criteria">Як ми оцінюємо приклади →</Link>
                    </p>
                </div>

                <aside className={styles.aside} aria-labelledby="photo-tips">
                    <h2 id="photo-tips" className={styles.asideTitle}>Як зробити корисне фото</h2>
                    <div className={styles.placeholder}>
                        <img src={imageIcon} alt="" className={styles.placeholderIcon} />
                        <span>фото</span>
                    </div>
                    <p className={styles.caption}>
                        Приклад: видно і сходи, і пандус, і двері. По такому фото зрозуміло, чи можна
                        потрапити всередину.
                    </p>
                    <ul className={styles.tips}>
                        <li>Знімайте з відстані, щоб було видно весь вхід</li>
                        <li>Без облич людей крупним планом</li>
                        <li>Якщо можна, додайте фото таблички чи кнопки виклику</li>
                    </ul>
                </aside>
            </div>
        </div>
    );
}
