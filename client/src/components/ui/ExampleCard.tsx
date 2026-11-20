import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from '../../styles/ui/ExampleCard.module.css';
import { StatusBadge } from './StatusBadge';
import { ReactionButton } from './ReactionButton';
import type { Example } from '../../features/examples/mock';
import imageIcon from '../../assets/icons/image-muted.svg';
import pinIcon from '../../assets/icons/pin-muted.svg';
import arrowIcon from '../../assets/icons/arrow-right-brand.svg';

interface ExampleCardProps {
    example: Example;
}

export function ExampleCard({ example }: ExampleCardProps) {
    // Поки без сервера: лічильник живе лише в цій картці
    const [isReacted, setIsReacted] = useState(false);
    const count = example.reactions + (isReacted ? 1 : 0);

    return (
        <article className={styles.card}>
            <div className={styles.photo}>
                {example.photoUrl ? (
                    <img src={example.photoUrl} alt={example.altText} className={styles.photoImg} />
                ) : (
                    <div className={styles.placeholder}>
                        <img src={imageIcon} alt="" className={styles.placeholderIcon} />
                        <span>фото</span>
                    </div>
                )}

                <div className={styles.badge}>
                    <StatusBadge status={example.status} />
                </div>
            </div>

            <div className={styles.body}>
                <p className={styles.category}>{example.category}</p>
                <h2 className={styles.title}>{example.title}</h2>
                <p className={styles.description}>{example.description}</p>

                <p className={styles.address}>
                    <img src={pinIcon} alt="" className={styles.addressIcon} />
                    {example.address}
                </p>

                <div className={styles.footer}>
                    <ReactionButton
                        count={count}
                        isActive={isReacted}
                        onClick={() => setIsReacted((prev) => !prev)}
                    />

                    {/* aria-label, бо інакше скрінрідер почує 6 однакових «Детальніше» */}
                    <Link
                        to={`/examples/${example.slug}`}
                        className={styles.more}
                        aria-label={`Детальніше: ${example.title}`}
                    >
                        Детальніше
                        <img src={arrowIcon} alt="" className={styles.moreIcon} />
                    </Link>
                </div>
            </div>
        </article>
    );
}
