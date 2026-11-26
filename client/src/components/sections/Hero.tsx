import { useNavigate } from 'react-router';
import { Button } from '../ui/Button.tsx';
import styles from '../../styles/sections/Hero.module.scss';
import { StatCard } from '../ui/StatCard';
import plusIcon from '../../assets/icons/plus-white.svg';
import imageIcon from '../../assets/icons/image.svg';
import checkIcon from '../../assets/icons/check-good.svg';
import partialIcon from '../../assets/icons/minus-partial.svg';
import crossIcon from '../../assets/icons/x-bad.svg';
import { useStats } from '../../hooks/useStats.ts';
import { statLabel } from '../../features/examples/plural.ts';

function Hero() {

    const navigate = useNavigate();
    const stats = useStats();

    return (
        <>
            <section className={styles.hero} aria-labelledby="hero-title">
                <div>
                <p className={styles.overline}>Курс «Інклюзія без ілюзії» · УКУ</p>
                <h1 id="hero-title">Як у Львові з доступністю?</h1>
                <p className={styles.lead}>
                    Збираємо вдалі й невдалі рішення для людей з інвалідністю, батьків з візочками та
                    літніх людей. Дивіться приклади, тисніть «Корисно» і додавайте свої.
                </p>
                <div className={styles.actions}>
                    <Button variant="primary" text="Запропонувати приклад" icon={plusIcon} onClick={() => { navigate('/add'); }} />
                    <Button variant="secondary" text="Як це працює" onClick={() => { navigate('/about'); }} />
                </div>
                </div>

                <div className={styles.stats}>
                    <StatCard icon={imageIcon} value={stats.total} label={statLabel('total', stats.total)} variant="neutral" />
                    <StatCard icon={checkIcon} value={stats.good} label={statLabel('good', stats.good)} variant="good" />
                    <StatCard icon={partialIcon} value={stats.partial} label={statLabel('partial', stats.partial)} variant="partial" />
                    <StatCard icon={crossIcon} value={stats.bad} label={statLabel('bad', stats.bad)} variant="bad" />
                </div>
            </section>
        </>
    )
}

export default Hero;