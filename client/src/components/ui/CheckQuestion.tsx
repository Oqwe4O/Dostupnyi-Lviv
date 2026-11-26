import styles from '../../styles/ui/CheckQuestion.module.scss';
import checkIcon from '../../assets/icons/check-brand.svg';
import alertIcon from '../../assets/icons/alert-bad.svg';
import type { CheckValue } from '../../types/types.ts';

interface CheckQuestionProps {
    name: string;
    title: string;
    question: string;
    norm: string;
    critical: boolean;
    value: CheckValue | null;
    setValue: (value: CheckValue) => void;
    error?: string;
}

const ANSWERS: { value: CheckValue; label: string }[] = [
    { value: 'yes', label: 'Так' },
    { value: 'no', label: 'Ні' },
    { value: 'na', label: 'Не стосується' },
];

export function CheckQuestion({ name, title, question, norm, critical, value, setValue, error }: CheckQuestionProps) {
    return (
        <fieldset
            className={`${styles.card} ${error ? styles.invalid : ''}`}
            aria-describedby={error ? `${name}-error` : undefined}
        >
            <legend className={styles.title}>
                {title}
                {critical && <span className={styles.critical}>ключова</span>}
            </legend>
            <p className={styles.question}>{question}</p>
            <p className={styles.norm}>{norm}</p>

            <div className={styles.answers}>
                {ANSWERS.map((answer) => (
                    <label key={answer.value} className={`${styles.answer} ${value === answer.value ? styles.selected : ''}`}>
                        <input
                            type="radio"
                            name={name}
                            value={answer.value}
                            checked={value === answer.value}
                            onChange={() => setValue(answer.value)}
                            className="visually-hidden"
                        />
                        {value === answer.value && <img src={checkIcon} alt="" className={styles.icon} />}
                        {answer.label}
                    </label>
                ))}
            </div>

            {error && (
                <p id={`${name}-error`} className={styles.error}>
                    <img src={alertIcon} alt="" className={styles.errorIcon} />
                    {error}
                </p>
            )}
        </fieldset>
    );
}
