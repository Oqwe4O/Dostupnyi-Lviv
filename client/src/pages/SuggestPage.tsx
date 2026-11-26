import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import styles from '../styles/pages/SuggestPage.module.scss';
import buttonStyles from '../styles/ui/Button.module.scss';
import { BackLink } from '../components/ui/BackLink.tsx';
import { Notice } from '../components/ui/Notice.tsx';
import { TextField } from '../components/ui/TextField.tsx';
import { SelectField } from '../components/ui/SelectField.tsx';
import { CheckQuestion } from '../components/ui/CheckQuestion.tsx';
import { PhotoUpload } from '../components/ui/PhotoUpload.tsx';
import { CHECKS } from '../features/examples/data.ts';
import { FetchService } from '../api/fetchService.ts';
import { SuggestService } from '../api/suggestService.ts';
import { getErrorMessage } from '../api/getErrorMessage.ts';
import type { CheckValue } from '../types/types.ts';
import type { Category, CheckKey, NewExample } from '../types/submission.ts';
import checkIcon from '../assets/icons/check-good.svg';
import imageIcon from '../assets/icons/image-muted.svg';
import plusIcon from '../assets/icons/plus.svg';

type Checks = Record<CheckKey, CheckValue | null>;

type Form = {
    photoUrl: string;
    title: string;
    categoryId: string;
    address: string;
    description: string;
    website: string;
    instagram: string;
    phone: string;
    checks: Checks;
};

type Errors = Record<string, string | undefined>;

const EMPTY_FORM: Form = {
    photoUrl: '',
    title: '',
    categoryId: '',
    address: '',
    description: '',
    website: '',
    instagram: '',
    phone: '',
    checks: { entrance: null, handrails: null, width: null, threshold: null, door: null, callButton: null },
};

const TIPS = [
    'Знімайте з відстані, щоб було видно весь вхід: сходи, пандус, двері',
    'Без облич людей крупним планом',
    'Якщо можна, додайте фото таблички чи кнопки виклику',
    'Фото стиснемо на вашому пристрої, тож розмір не важливий',
];

function validate(form: Form) {
    const errors: Errors = {};

    if (!form.photoUrl) errors.photoUrl = 'Додайте фото місця';
    if (!form.title.trim()) errors.title = 'Вкажіть назву місця';
    if (!form.categoryId) errors.categoryId = 'Оберіть категорію зі списку';
    if (!form.address.trim()) errors.address = 'Вкажіть адресу';
    if (!form.description.trim()) errors.description = 'Опишіть, що саме вдале чи невдале';

    for (const check of CHECKS) {
        if (!form.checks[check.key as CheckKey]) errors[check.key] = 'Оберіть одну з відповідей';
    }

    return errors;
}

function toPayload(form: Form): NewExample {
    return {
        photoUrl: form.photoUrl,
        title: form.title.trim(),
        categoryId: Number(form.categoryId),
        address: form.address.trim(),
        description: form.description.trim(),
        website: form.website.trim() || undefined,
        instagram: form.instagram.trim().replace(/^@/, '') || undefined,
        phone: form.phone.trim() || undefined,
        ...(form.checks as Record<CheckKey, CheckValue>),
    };
}

function fieldsWord(count: number) {
    if (count % 10 === 1 && count % 100 !== 11) return 'поле';
    if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) return 'поля';
    return 'полів';
}

export function SuggestPage() {
    const [form, setForm] = useState<Form>(EMPTY_FORM);
    const [errors, setErrors] = useState<Errors>({});
    const [isSent, setIsSent] = useState(false);
    const summaryRef = useRef<HTMLDivElement>(null);

    const { data: categories = [] } = useQuery<Category[]>({
        queryKey: ['categories'],
        queryFn: () => new FetchService().getCategories(),
    });

    const mutation = useMutation({
        mutationFn: (data: NewExample) => new SuggestService().createExample(data),
        onSuccess: () => {
            setIsSent(true);
            window.scrollTo(0, 0);
        },
    });

    const update = (key: keyof Omit<Form, 'checks'>, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const updateCheck = (key: CheckKey, value: CheckValue) => {
        setForm((prev) => ({ ...prev, checks: { ...prev.checks, [key]: value } }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const found = validate(form);
        setErrors(found);

        if (Object.keys(found).length > 0) {
            requestAnimationFrame(() => summaryRef.current?.focus());
            return;
        }

        mutation.mutate(toPayload(form));
    };

    const reset = () => {
        setForm(EMPTY_FORM);
        setErrors({});
        mutation.reset();
        setIsSent(false);
    };

    if (isSent) {
        return (
            <div className={styles.sent}>
                <title>Заявку надіслано — Доступний Львів</title>
                <span className={styles.sentIcon}>
                    <img src={checkIcon} alt="" />
                </span>
                <h1>Дякуємо! Заявку надіслано</h1>
                <p className={styles.lead}>
                    Ми перевіримо її протягом кількох днів. Якщо все гаразд, приклад з’явиться в каталозі.
                </p>
                <div className={styles.sentActions}>
                    <Link to="/" className={`${buttonStyles.button} ${buttonStyles.primary}`}>До каталогу</Link>
                    <button type="button" className={`${buttonStyles.button} ${buttonStyles.secondary}`} onClick={reset}>
                        <img src={plusIcon} alt="" className={buttonStyles.icon} />
                        <span>Запропонувати ще один</span>
                    </button>
                </div>
            </div>
        );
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

                <section className={styles.tips} aria-labelledby="tips-title">
                    <div className={styles.tipsText}>
                        <h2 id="tips-title" className={styles.tipsTitle}>Як зробити корисне фото</h2>
                        <ul className={styles.tipsList}>
                            {TIPS.map((tip) => (
                                <li key={tip}>
                                    <img src={checkIcon} alt="" className={styles.tipIcon} />
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <figure className={styles.example}>
                        <div className={styles.examplePhoto}>
                            <img src={imageIcon} alt="" className={styles.exampleIcon} />
                            <span>фото</span>
                        </div>
                        <figcaption className={styles.exampleCaption}>Приклад: видно і сходи, і пандус, і двері</figcaption>
                    </figure>
                </section>

                <section className={styles.section} aria-labelledby="step-photo">
                    <div className={styles.stepHead}>
                        <span className={styles.number} aria-hidden="true">1</span>
                        <h2 id="step-photo">Фото</h2>
                    </div>
                    <p className={styles.stepText}>Знімайте з відстані, щоб було видно весь вхід.</p>
                    <PhotoUpload photoUrl={form.photoUrl} setPhotoUrl={(url) => update('photoUrl', url)} error={errors.photoUrl} />
                </section>

                <section className={styles.section} aria-labelledby="step-place">
                    <div className={styles.stepHead}>
                        <span className={styles.number} aria-hidden="true">2</span>
                        <h2 id="step-place">Про місце</h2>
                    </div>
                    <div className={styles.row}>
                        <TextField
                            id="title"
                            label="Назва"
                            value={form.title}
                            setValue={(value) => update('title', value)}
                            placeholder="Напр., Аптека на Городоцькій"
                            maxLength={100}
                            error={errors.title}
                        />
                        <SelectField
                            id="categoryId"
                            label="Категорія"
                            value={form.categoryId}
                            setValue={(value) => update('categoryId', value)}
                            options={categories.map((c) => ({ value: String(c.id), label: c.name }))}
                            placeholder="Оберіть категорію"
                            error={errors.categoryId}
                        />
                    </div>
                    <TextField
                        id="address"
                        label="Адреса"
                        value={form.address}
                        setValue={(value) => update('address', value)}
                        placeholder="вул. Городоцька, 15"
                        helper="Лише вулиця й номер, «Львів» додамо самі"
                        maxLength={200}
                        autoComplete="street-address"
                        error={errors.address}
                    />
                    <TextField
                        id="description"
                        label="Опис"
                        value={form.description}
                        setValue={(value) => update('description', value)}
                        placeholder="Що саме вдале чи невдале? Напр., пандус крутий і без поручнів"
                        multiline
                        maxLength={1000}
                        error={errors.description}
                    />
                </section>

                <section className={styles.section} aria-labelledby="step-checks">
                    <div className={styles.stepHead}>
                        <span className={styles.number} aria-hidden="true">3</span>
                        <h2 id="step-checks">Що перевірили</h2>
                    </div>
                    <p className={styles.stepText}>
                        Відповідайте на те, що бачите. Якщо ознака не про це місце (немає сходів — немає й
                        поручнів), обирайте «Не стосується».
                    </p>
                    <div className={styles.questions}>
                        {CHECKS.map((check) => (
                            <CheckQuestion
                                key={check.key}
                                name={check.key}
                                title={check.title}
                                question={check.question}
                                norm={check.norm}
                                critical={check.critical}
                                value={form.checks[check.key as CheckKey]}
                                setValue={(value) => updateCheck(check.key as CheckKey, value)}
                                error={errors[check.key]}
                            />
                        ))}
                    </div>
                </section>

                <section className={styles.section} aria-labelledby="step-contacts">
                    <div className={styles.stepHead}>
                        <span className={styles.number} aria-hidden="true">4</span>
                        <h2 id="step-contacts">Контакти місця</h2>
                    </div>
                    <p className={styles.stepText}>Необов’язково. Допоможе людям уточнити, як потрапити всередину.</p>
                    <div className={styles.contacts}>
                        <TextField id="website" label="Сайт" type="url" value={form.website} setValue={(value) => update('website', value)} placeholder="https://" />
                        <TextField id="instagram" label="Instagram" value={form.instagram} setValue={(value) => update('instagram', value)} placeholder="@назва_закладу" maxLength={50} />
                        <TextField id="phone" label="Телефон" type="tel" value={form.phone} setValue={(value) => update('phone', value)} placeholder="+380" maxLength={30} />
                    </div>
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
