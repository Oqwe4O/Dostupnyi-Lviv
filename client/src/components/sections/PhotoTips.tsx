import styles from '../../styles/sections/PhotoTips.module.scss';
import checkIcon from '../../assets/icons/check-good.svg';
import exampleImage from '../../assets/illustrations/photo-example.svg';

const TIPS = [
    'Знімайте з відстані, щоб було видно весь вхід: сходи, пандус, двері',
    'Без облич людей крупним планом',
    'Якщо можна, додайте фото таблички чи кнопки виклику',
    'Фото стиснемо на вашому пристрої, тож розмір не важливий',
];

export function PhotoTips() {
    return (
        <section className={styles.tips} aria-labelledby="tips-title">
            <div className={styles.text}>
                <h2 id="tips-title" className={styles.title}>Як зробити корисне фото</h2>
                <ul className={styles.list}>
                    {TIPS.map((tip) => (
                        <li key={tip}>
                            <img src={checkIcon} alt="" className={styles.icon} />
                            {tip}
                        </li>
                    ))}
                </ul>
            </div>
            <figure className={styles.example}>
                <img
                    src={exampleImage}
                    alt="Схема кадру: у рамці вхід повністю, видно сходи, пандус з поручнем і двері"
                    className={styles.photo}
                />
                <figcaption className={styles.caption}>Приклад кадру: видно і сходи, і пандус, і двері</figcaption>
            </figure>
        </section>
    );
}
