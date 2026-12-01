import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import styles from '../styles/pages/ExamplePage.module.scss';
import buttonStyles from '../styles/ui/Button.module.scss';
import { BackLink } from '../components/ui/BackLink.tsx';
import { StatusBadge } from '../components/ui/StatusBadge.tsx';
import { ExampleReaction } from '../components/ui/ExampleReaction.tsx';
import { Notice } from '../components/ui/Notice.tsx';
import { ChecksList } from '../components/ui/ChecksList.tsx';
import { EmptyState } from '../components/ui/EmptyState.tsx';
import { ExampleSkeleton } from '../components/sections/ExampleSkeleton.tsx';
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
import { isAxiosError } from 'axios';
import { CHECKS } from '../features/examples/data.ts';
import { displayPhone, withCity } from '../features/examples/contacts.ts';
import type { CheckKey } from '../types/submission.ts';

export function ExamplePage() {
    const { slug = '' } = useParams<string>();
    const location = useLocation();
    const backSearch = (location.state as { from?: string } | null)?.from ?? '';

    const { data: example, isLoading, error, refetch } = useQuery({
        queryKey: ['example', slug],
        queryFn: () => new FetchService().getExample(slug),
        enabled: !!slug,
        refetchInterval: 30_000,
        retry: (count, err) => !(isAxiosError(err) && err.response?.status === 404) && count < 2,
    });

    const [showToast, setShowToast] = useState(false);
    const [selected, setSelected] = useState({ slug, index: 0 });
    const photoIndex = selected.slug === slug ? selected.index : 0;

    useEffect(() => {
        if (!showToast) return;
        const timer = setTimeout(() => setShowToast(false), 4000);
        return () => clearTimeout(timer);
    }, [showToast]);

    if (isLoading) {
        return <ExampleSkeleton />;
    }

    const isNotFound = isAxiosError(error) && error.response?.status === 404;

    if (error && !isNotFound) {
        return (
            <div className={styles.page}>
                <BackLink to={`/${backSearch}`} text="Усі приклади" />
                {navigator.onLine ? (
                    <EmptyState
                        variant="error"
                        title="Не вдалося завантажити приклад"
                        text="Можливо, проблема зі з’єднанням. Дані нікуди не зникли."
                        actionText="Спробувати ще"
                        onAction={() => refetch()}
                    />
                ) : (
                    <EmptyState
                        variant="offline"
                        title="Немає інтернету"
                        text="Підключіться до мережі, і ми одразу покажемо приклад."
                        actionText="Оновити сторінку"
                        onAction={() => refetch()}
                    />
                )}
            </div>
        );
    }

    if (!example) {
        return <NotFoundPage />;
    }

    const { website, instagram, phone } = example;
    const hasContacts = website || instagram || phone;
    const gallery = [{ url: example.photoUrl, altText: example.altText }, ...(example.photos ?? [])];
    const photo = gallery[photoIndex] ?? gallery[0];
    const checks = Object.fromEntries(CHECKS.map((check) => [check.key, example[check.key as CheckKey]]));

    return (
        <div className={styles.page}>
            <title>{`${example.title} — Доступний Львів`}</title>

            <BackLink to={`/${backSearch}`} text="Усі приклади" />

            <div className={styles.layout}>
                <div className={styles.media}>
                    {photo.url ? (
                        <img src={photo.url} alt={photo.altText ?? ''} className={styles.photo} />
                    ) : (
                        <div className={styles.placeholder}>
                            <img src={imageIcon} alt="" className={styles.placeholderIcon} />
                            <span>фото</span>
                        </div>
                    )}

                    {gallery.length > 1 && (
                        <ul className={styles.thumbs} aria-label="Фото місця">
                            {gallery.map((item, index) => (
                                <li key={item.url}>
                                    <button
                                        type="button"
                                        className={`${styles.thumb} ${index === photoIndex ? styles.thumbActive : ''}`}
                                        aria-label={`Фото ${index + 1} з ${gallery.length}`}
                                        aria-current={index === photoIndex}
                                        onClick={() => setSelected({ slug, index })}
                                    >
                                        <img src={item.url} alt="" className={styles.thumbImage} />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}

                    {photo.altText && (
                        <div className={styles.altText}>
                            <img src={eyeIcon} alt="" className={styles.altIcon} />
                            <div>
                                <p className={styles.altTitle}>Що на фото</p>
                                <p className={styles.altBody}>{photo.altText}</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className={`${styles.info} ${styles.summary}`}>
                    <StatusBadge status={example.status} />
                    <p className={styles.category}>{example.category.name}</p>
                    <h1>{example.title}</h1>
                    {example.description && <p className={styles.description}>{example.description}</p>}
                </div>

                <div className={`${styles.info} ${styles.checks}`}>
                    <h2>Що перевірили</h2>
                    <ChecksList checks={checks} />
                    <Link to="/criteria" className={styles.criteriaLink}>Як ми оцінюємо приклади</Link>
                </div>

                <div className={`${styles.info} ${styles.details}`}>
                    <ExampleReaction
                        exampleId={example.id}
                        count={example.reactions}
                        withHint
                        onReacted={() => setShowToast(true)}
                    />

                    <hr className={styles.divider} />

                    <h2>Адреса</h2>
                    <p className={styles.row}>
                        <img src={pinIcon} alt="" className={styles.rowIcon} />
                        {withCity(example.address)}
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
                                        <a href={`tel:${phone}`}>{displayPhone(phone)}</a>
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
