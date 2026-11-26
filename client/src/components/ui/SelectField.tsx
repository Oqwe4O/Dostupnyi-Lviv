import styles from '../../styles/ui/Field.module.scss';
import alertIcon from '../../assets/icons/alert-bad.svg';

interface SelectFieldProps {
    id: string;
    label: string;
    value: string;
    setValue: (value: string) => void;
    options: { value: string; label: string }[];
    placeholder: string;
    error?: string;
}

export function SelectField({ id, label, value, setValue, options, placeholder, error }: SelectFieldProps) {
    const hintId = `${id}-hint`;

    return (
        <div className={styles.field}>
            <label htmlFor={id} className={styles.label}>{label}</label>

            <select
                id={id}
                value={value}
                className={`${styles.control} ${styles.select} ${error ? styles.invalid : ''} ${value ? '' : styles.empty}`}
                aria-invalid={!!error}
                aria-describedby={error ? hintId : undefined}
                onChange={(e) => setValue(e.target.value)}
            >
                <option value="" disabled>{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>

            {error && (
                <p id={hintId} className={styles.error}>
                    <img src={alertIcon} alt="" className={styles.errorIcon} />
                    {error}
                </p>
            )}
        </div>
    );
}
