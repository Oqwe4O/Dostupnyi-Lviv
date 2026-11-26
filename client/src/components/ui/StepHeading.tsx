import styles from '../../styles/ui/StepHeading.module.scss';

interface StepHeadingProps {
    id: string;
    number: number;
    title: string;
    text?: string;
}

export function StepHeading({ id, number, title, text }: StepHeadingProps) {
    return (
        <div className={styles.heading}>
            <div className={styles.title}>
                <span className={styles.number} aria-hidden="true">{number}</span>
                <h2 id={id}>{title}</h2>
            </div>
            {text && <p className={styles.text}>{text}</p>}
        </div>
    );
}
