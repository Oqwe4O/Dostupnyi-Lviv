import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import styles from '../styles/pages/SuggestPage.module.scss';
import buttonStyles from '../styles/ui/Button.module.scss';
import { BackLink } from '../components/ui/BackLink.tsx';
import { Notice } from '../components/ui/Notice.tsx';
import { PhotoUpload } from '../components/ui/PhotoUpload.tsx';
import { ExtraPhotos, MAX_EXTRA_PHOTOS } from '../components/ui/ExtraPhotos.tsx';
import { StepHeading } from '../components/ui/StepHeading.tsx';
import { PhotoTips } from '../components/sections/PhotoTips.tsx';
import { PlaceFields } from '../components/sections/PlaceFields.tsx';
import { ChecksFields } from '../components/sections/ChecksFields.tsx';
import { ContactFields } from '../components/sections/ContactFields.tsx';
import { SuggestSent } from '../components/sections/SuggestSent.tsx';
import { EMPTY_FORM, fieldsWord, toPayload, validate } from '../features/examples/suggestForm.ts';
import type { FormErrors, SuggestForm } from '../features/examples/suggestForm.ts';
import { FetchService } from '../api/fetchService.ts';
import { SuggestService } from '../api/suggestService.ts';
import { getErrorMessage } from '../api/getErrorMessage.ts';
import type { CheckValue } from '../types/types.ts';
import type { CheckKey, NewExample } from '../types/submission.ts';

export function SuggestPage() {
    const [form, setForm] = useState<SuggestForm>(EMPTY_FORM);
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSent, setIsSent] = useState(false);
    const summaryRef = useRef<HTMLDivElement>(null);
    const isSubmitting = useRef(false);

    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: () => new FetchService().getCategories(),
    });

    const mutation = useMutation({
        mutationFn: (data: NewExample) => new SuggestService().createExample(data),
        onSuccess: () => {
            setIsSent(true);
            window.scrollTo(0, 0);
        },
        onSettled: () => {
            isSubmitting.current = false;
        },
    });

    const update = (key: keyof Omit<SuggestForm, 'checks' | 'photos'>, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const updateCheck = (key: CheckKey, value: CheckValue) => {
        setForm((prev) => ({ ...prev, checks: { ...prev.checks, [key]: value } }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting.current) return;

        const found = validate(form);
        setErrors(found);

        if (Object.keys(found).length > 0) {
            requestAnimationFrame(() => summaryRef.current?.focus());
            return;
        }

        isSubmitting.current = true;
        mutation.mutate(toPayload(form));
    };

    const reset = () => {
        setForm(EMPTY_FORM);
        setErrors({});
        mutation.reset();
        setIsSent(false);
    };

    if (isSent) {
        return <SuggestSent onReset={reset} />;
    }

    const errorCount = Object.values(errors).filter(Boolean).length;

    return (
        <div className={styles.page}>
            <title>Запропонувати приклад — Доступний Львів</title>

            <form className={styles.form} noValidate onSubmit={handleSubmit}>
                <div className={styles.intro}>
                    <BackLink to="/" text="Усі приклади" />
                    <h1>Запропонувати приклад</h1>
                    <p className={styles.lead}>
                        Розкажіть про вдалий чи невдалий вхід у Львові. Команда курсу перевірить заявку, перш ніж
                        вона з’явиться в каталозі.
                    </p>
                    <div ref={summaryRef} tabIndex={-1} role="alert" className={styles.summary}>
                        {errorCount > 0 && (
                            <Notice
                                variant="error"
                                title={`Перевірте ${errorCount} ${fieldsWord(errorCount)}`}
                                text="Вони позначені червоним. Решту ми зберегли."
                            />
                        )}
                    </div>
                </div>

                <PhotoTips />

                <section className={styles.section} aria-labelledby="step-photo">
                    <StepHeading id="step-photo" number={1} title="Фото" text="Знімайте з відстані, щоб було видно весь вхід." />
                    <PhotoUpload photoUrl={form.photoUrl} setPhotoUrl={(url) => update('photoUrl', url)} error={errors.photoUrl} />
                    {form.photoUrl && (
                        <ExtraPhotos
                            photos={form.photos}
                            onAdd={(url) => setForm((prev) => ({ ...prev, photos: [...prev.photos, url].slice(0, MAX_EXTRA_PHOTOS) }))}
                            onRemove={(url) => setForm((prev) => ({ ...prev, photos: prev.photos.filter((photo) => photo !== url) }))}
                        />
                    )}
                </section>

                <section className={styles.section} aria-labelledby="step-place">
                    <StepHeading id="step-place" number={2} title="Про місце" />
                    <PlaceFields values={form} categories={categories} onChange={update} errors={errors} />
                </section>

                <section className={styles.section} aria-labelledby="step-checks">
                    <StepHeading
                        id="step-checks"
                        number={3}
                        title="Що перевірили"
                        text="Відповідайте на те, що бачите. Якщо ознака не про це місце (немає сходів — немає й поручнів), обирайте «Не стосується»."
                    />
                    <ChecksFields checks={form.checks} onChange={updateCheck} errors={errors} />
                </section>

                <section className={styles.section} aria-labelledby="step-contacts">
                    <StepHeading
                        id="step-contacts"
                        number={4}
                        title="Контакти місця"
                        text="Необов’язково. Допоможе людям уточнити, як потрапити всередину."
                    />
                    <ContactFields values={form} onChange={update} errors={errors} />
                </section>

                <Notice
                    title="Що буде далі"
                    text="Ми перевіримо заявку й опублікуємо її протягом кількох днів. Ваших особистих даних не збираємо."
                />

                {mutation.isError && (
                    <Notice
                        variant="error"
                        title="Не вдалося надіслати заявку"
                        text={getErrorMessage(mutation.error, 'Спробуйте ще раз за хвилину.')}
                    />
                )}

                <div className={styles.submit}>
                    <button
                        type="submit"
                        className={`${buttonStyles.button} ${buttonStyles.primary} ${styles.submitButton}`}
                        disabled={mutation.isPending}
                    >
                        {mutation.isPending ? 'Надсилаємо…' : 'Надіслати на перевірку'}
                    </button>
                    <p className={styles.legal}>Надсилаючи, ви погоджуєтесь, що фото й опис з’являться на сайті.</p>
                    <p className={styles.criteriaLink}>
                        Не знаєте, на що дивитися? <Link to="/criteria">Як ми оцінюємо приклади →</Link>
                    </p>
                </div>
            </form>
        </div>
    );
}
