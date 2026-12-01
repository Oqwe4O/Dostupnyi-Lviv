import { Link, useLocation } from 'react-router';
import styles from '../../styles/ui/ExampleCard.module.scss';
import { StatusBadge } from './StatusBadge';
import { ExampleReaction } from './ExampleReaction';
import type { Example } from '../../types/types.ts';
import imageIcon from '../../assets/icons/image-muted.svg';
import pinIcon from '../../assets/icons/pin-muted.svg';
import arrowIcon from '../../assets/icons/arrow-right-brand.svg';

interface ExampleCardProps {
    example: Example;
}

export function ExampleCard({ example }: ExampleCardProps) {
    const { search } = useLocation();

    return (
        <article className={styles.card}>
            <div className={styles.photo}>
                {example.photoUrl ? (
                    <img src={example.photoUrl} alt={example.altText ?? ''} className={styles.photoImg} />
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
                <p className={styles.category}>{example.category.name}</p>
                <h2 className={styles.title}>{example.title}</h2>
                {example.description && <p className={styles.description}>{example.description}</p>}

                <p className={styles.address}>
                    <img src={pinIcon} alt="" className={styles.addressIcon} />
                    {example.address}
                </p>

                <div className={styles.footer}>
                    <ExampleReaction exampleId={example.id} count={example.reactions} />

                    <Link
                        to={`/examples/${example.slug}`}
                        state={{ from: search }}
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
