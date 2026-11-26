import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import styles from '../styles/pages/ExamplePage.module.scss';
import buttonStyles from '../styles/ui/Button.module.scss';
import { BackLink } from '../components/ui/BackLink.tsx';
import { StatusBadge } from '../components/ui/StatusBadge.tsx';
import { ReactionButton } from '../components/ui/ReactionButton.tsx';
import { Notice } from '../components/ui/Notice.tsx';
import { ChecksList } from '../components/ui/ChecksList.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';
import imageIcon from '../assets/icons/image-muted.svg';
import eyeIcon from '../assets/icons/eye.svg';
import pinIcon from '../assets/icons/pin.svg';
import externalIcon from '../assets/icons/external-brand.svg';
import globeIcon from '../assets/icons/globe.svg';
import instagramIcon from '../assets/icons/instagram.svg';
import phoneIcon from '../assets/icons/phone.svg';
import { FetchService } from '../api/fetchService.ts';
import { useQuery } from '@tanstack/react-query';
import { CHECKS } from '../features/examples/data.ts';
import type { CheckKey } from '../types/submission.ts';

export function ExamplePage() {
    const { slug = '' } = useParams<string>();

    const { data: example, isLoading } = useQuery({
        queryKey: ['example', slug],
        queryFn: () => new FetchService().getExample(slug),
        enabled: !!slug,
        retry: false,
    });

    const [isReacted, setIsReacted] = useState(false);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        if (!showToast) return;
        const timer = setTimeout(() => setShowToast(false), 4000);
        return () => clearTimeout(timer);
    }, [showToast]);

    if (isLoading) {
        return <p className={styles.loading}>Завантаження…</p>;
    }

    if (!example) {
        return <NotFoundPage />;
    }

    const handleReaction = () => {
        setIsReacted((prev) => !prev);
        setShowToast(!isReacted);
    };

    const { website, instagram, phone } = example;
    const hasContacts = website || instagram || phone;
    const checks = Object.fromEntries(CHECKS.map((check) => [check.key, example[check.key as CheckKey]]));

    return (
        <div className={styles.page}>
            <title>{`${example.title} — Доступний Львів`}</title>

            <BackLink to="/" text="Усі приклади" />

            <div className={styles.layout}>
                <div className={styles.media}>
                    {example.photoUrl ? (
                        <img src={example.photoUrl} alt={example.altText ?? ''} className={styles.photo} />
                    ) : (
                        <div className={styles.placeholder}>
                            <img src={imageIcon} alt="" className={styles.placeholderIcon} />
                            <span>фото</span>
                        </div>
                    )}

                    <div className={styles.altText}>
                        <img src={eyeIcon} alt="" className={styles.altIcon} />
                        <div>
                            <p className={styles.altTitle}>Що на фото</p>
                            <p className={styles.altBody}>{example.altText}</p>
                        </div>
                    </div>
                </div>

                <div className={`${styles.info} ${styles.summary}`}>
                    <StatusBadge status={example.status} />
                    <p className={styles.category}>{example.category.name}</p>
                    <h1>{example.title}</h1>
                    <p className={styles.description}>{example.description}</p>
                </div>

                <div className={`${styles.info} ${styles.checks}`}>
                    <h2>Що перевірили</h2>
                    <ChecksList checks={checks} />
                    <Link to="/criteria" className={styles.criteriaLink}>Як ми оцінюємо приклади</Link>
                </div>

                <div className={`${styles.info} ${styles.details}`}>
                    <div className={styles.reaction}>
                        <ReactionButton
                            count={example.reactions + (isReacted ? 1 : 0)}
                            isActive={isReacted}
                            onClick={handleReaction}
                        />
                        <span className={styles.hint}>
                            {isReacted ? 'Ви позначили як корисне' : 'Позначте, якщо приклад корисний'}
                        </span>
                    </div>

                    <hr className={styles.divider} />

                    <h2>Адреса</h2>
                    <p className={styles.row}>
                        <img src={pinIcon} alt="" className={styles.rowIcon} />
                        {example.address}, Львів
                    </p>
                    <a
                        href={example.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`${buttonStyles.button} ${buttonStyles.secondary} ${styles.mapsButton}`}
                    >
                        <img src={externalIcon} alt="" className={buttonStyles.icon} />
                        <span>Відкрити в Google Maps</span>
                        <span className="visually-hidden">(відкриється в новій вкладці)</span>
                    </a>

                    {hasContacts && (
                        <>
                            <h2>Контакти</h2>
                            <ul className={styles.contacts}>
                                {website && (
                                    <li className={styles.row}>
                                        <img src={globeIcon} alt="" className={styles.rowIcon} />
                                        <a href={website} target="_blank" rel="noreferrer">
                                            {website.replace('https://', '')}
                                        </a>
                                    </li>
                                )}
                                {instagram && (
                                    <li className={styles.row}>
                                        <img src={instagramIcon} alt="" className={styles.rowIcon} />
                                        <a href={`https://instagram.com/${instagram}`} target="_blank" rel="noreferrer">
                                            @{instagram}
                                        </a>
                                    </li>
                                )}
                                {phone && (
                                    <li className={styles.row}>
                                        <img src={phoneIcon} alt="" className={styles.rowIcon} />
                                        <a href={`tel:${phone}`}>{phone}</a>
                                    </li>
                                )}
                            </ul>
                        </>
                    )}
                </div>
            </div>

            <div role="status" className={styles.toast}>
                {showToast && <Notice variant="success" title="Дякуємо!" text="Ваш голос «Корисно» зараховано." />}
            </div>
        </div>
    );
}
