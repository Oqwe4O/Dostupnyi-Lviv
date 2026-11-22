import styles from '../../styles/ui/ChecksList.module.scss';
import checkIcon from '../../assets/icons/check-good.svg';
import crossIcon from '../../assets/icons/x-bad.svg';
import minusIcon from '../../assets/icons/minus-muted.svg';
import { CHECKS } from '../../features/examples/data';
import type { CheckValue } from '../../features/examples/mock';

interface ChecksListProps {
    checks: Record<string, CheckValue>;
}

const ICONS = { yes: checkIcon, no: crossIcon, na: minusIcon };
const LABELS = { yes: 'Так', no: 'Ні', na: 'Не стосується' };

export function ChecksList({ checks }: ChecksListProps) {
    const passed = CHECKS.filter((check) => checks[check.key] === 'yes').length;
    const counted = CHECKS.filter((check) => checks[check.key] !== 'na').length;

    return (
        <div className={styles.checks}>
            <p className={styles.summary}>
                Відповідає <strong>{passed} з {counted}</strong> ознак
            </p>
            <ul className={styles.list}>
                {CHECKS.map((check) => {
                    const value = checks[check.key];
                    return (
                        <li key={check.key} className={`${styles.item} ${styles[value]}`}>
                            <img src={ICONS[value]} alt="" className={styles.icon} />
                            <span className={styles.title}>
                                {check.title}
                                {check.critical && <span className={styles.critical}>ключова</span>}
                            </span>
                            <span className={styles.value}>{LABELS[value]}</span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
