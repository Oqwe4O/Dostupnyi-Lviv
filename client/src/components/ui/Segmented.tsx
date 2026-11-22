import styles from '../../styles/ui/Segmented.module.scss';
import type { Status } from '../../features/examples/mock';

interface SegmentedProps {
    status: 'all' | Status;
    setStatus: (status: 'all' | Status) => void;
}

const LABELS = { all: 'Усі', good: '✓ Вдалі', partial: '− Частково', bad: '✕ Невдалі' };

function Segmented({ status, setStatus }: SegmentedProps) {
    return (
        <div role="group" aria-label="Статус" className={styles.segmented}>
            {(['all', 'good', 'partial', 'bad'] as const).map((s) => (
                <button
                    key={s}
                    type="button"
                    className={`${styles.segment} ${status === s ? styles.active : ''}`}
                    aria-pressed={status === s}
                    onClick={() => setStatus(s)}
                >
                    {LABELS[s]}
                </button>
            ))}
        </div>
    )
}

export default Segmented;
