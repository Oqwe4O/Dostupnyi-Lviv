import styles from '../../styles/ui/Field.module.scss';
import alertIcon from '../../assets/icons/alert-bad.svg';

interface TextFieldProps {
    id: string;
    label: string;
    value: string;
    setValue: (value: string) => void;
    placeholder?: string;
    helper?: string;
    error?: string;
    multiline?: boolean;
    maxLength?: number;
    type?: 'text' | 'password' | 'url' | 'tel';
    autoComplete?: string;
}

export function TextField({
    id,
    label,
    value,
    setValue,
    placeholder,
    helper,
    error,
    multiline,
    maxLength,
    type = 'text',
    autoComplete,
}: TextFieldProps) {
    const hintId = `${id}-hint`;
    const hint = error || helper;
    const inputProps = {
        id,
        value,
        placeholder,
        maxLength,
        autoComplete,
        className: `${styles.control} ${error ? styles.invalid : ''}`,
        'aria-invalid': !!error,
        'aria-describedby': hint ? hintId : undefined,
    };

    return (
        <div className={styles.field}>
            <label htmlFor={id} className={styles.label}>{label}</label>

            {multiline ? (
                <div className={styles.textareaWrap}>
                    <textarea {...inputProps} rows={4} onChange={(e) => setValue(e.target.value)} />
                    {maxLength && (
                        <span className={styles.counter} aria-hidden="true">{value.length} / {maxLength}</span>
                    )}
                </div>
            ) : (
                <input {...inputProps} type={type} onChange={(e) => setValue(e.target.value)} />
            )}

            {hint && (
                <p id={hintId} className={error ? styles.error : styles.helper}>
                    {error && <img src={alertIcon} alt="" className={styles.errorIcon} />}
                    {hint}
                </p>
            )}
        </div>
    );
}
