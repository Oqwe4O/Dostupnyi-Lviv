import styles from '../../styles/ui/Segmented.module.scss';

interface SegmentedProps {
    status: 'all' | 'good' | 'bad';
    setStatus: (status: 'all' | 'good' | 'bad') => void;
}

function Segmented({ status, setStatus }: SegmentedProps) {
    return (
        <div role="group" aria-label="Статус" className={styles.segmented}>
            {(['all', 'good', 'bad'] as const).map((s) => (
                <button
                    key={s}
                    type="button"
                    className={`${styles.segment} ${status === s ? styles.active : ''}`}
                    aria-pressed={status === s}
                    onClick={() => setStatus(s)}
                >
                    {s === 'all' ? 'Усі' : s === 'good' ? '✓ Вдалі' : '✕ Невдалі'}
                </button>
            ))}
        </div>
    )
}

export default Segmented;
