import { Link } from 'react-router';
import styles from '../../styles/ui/RequestCard.module.scss';
import pinIcon from '../../assets/icons/pin-muted.svg';
import arrowIcon from '../../assets/icons/arrow-right-muted.svg';
import type { AdminExample } from '../../types/submission.ts';
import { formatDate } from '../../features/examples/formatDate.ts';

interface RequestCardProps {
    example: AdminExample;
}

export function RequestCard({ example }: RequestCardProps) {
    return (
        <Link to={`/admin/examples/${example.id}`} className={styles.card}>
            <img src={example.photoUrl} alt="" className={styles.thumb} loading="lazy" />
            <div className={styles.info}>
                <p className={styles.category}>{example.category.name}</p>
                <p className={styles.title}>{example.title}</p>
                <p className={styles.address}>
                    <img src={pinIcon} alt="" className={styles.pin} />
                    {example.address}
                </p>
                <p className={styles.date}>Надіслано {formatDate(example.createdAt)}</p>
            </div>
            <img src={arrowIcon} alt="" className={styles.arrow} />
        </Link>
    );
}
