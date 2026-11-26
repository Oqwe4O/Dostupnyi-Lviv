import styles from '../../styles/sections/ChecksFields.module.scss';
import { CheckQuestion } from '../ui/CheckQuestion.tsx';
import { CHECKS } from '../../features/examples/data.ts';
import type { CheckValue } from '../../types/types.ts';
import type { CheckKey } from '../../types/submission.ts';
import type { Checks, FormErrors } from '../../features/examples/suggestForm.ts';

interface ChecksFieldsProps {
    checks: Checks;
    onChange: (key: CheckKey, value: CheckValue) => void;
    errors?: FormErrors;
}

export function ChecksFields({ checks, onChange, errors = {} }: ChecksFieldsProps) {
    return (
        <div className={styles.questions}>
            {CHECKS.map((check) => (
                <CheckQuestion
                    key={check.key}
                    name={check.key}
                    title={check.title}
                    question={check.question}
                    norm={check.norm}
                    critical={check.critical}
                    value={checks[check.key as CheckKey]}
                    setValue={(value) => onChange(check.key as CheckKey, value)}
                    error={errors[check.key]}
                />
            ))}
        </div>
    );
}
