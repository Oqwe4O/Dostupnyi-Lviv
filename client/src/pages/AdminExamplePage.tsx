import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import styles from '../styles/pages/AdminExamplePage.module.scss';
import buttonStyles from '../styles/ui/Button.module.scss';
import { BackLink } from '../components/ui/BackLink.tsx';
import { Notice } from '../components/ui/Notice.tsx';
import { TextField } from '../components/ui/TextField.tsx';
import { SelectField } from '../components/ui/SelectField.tsx';
import { CheckQuestion } from '../components/ui/CheckQuestion.tsx';
import { ChecksList } from '../components/ui/ChecksList.tsx';
import { StatusBadge } from '../components/ui/StatusBadge.tsx';
import { ConfirmDialog } from '../components/ui/ConfirmDialog.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';
import { CHECKS } from '../features/examples/data.ts';
import { getStatus } from '../features/examples/status.ts';
import { formatDate } from '../features/examples/formatDate.ts';
import { AdminService } from '../api/adminService.ts';
import { FetchService } from '../api/fetchService.ts';
import { getErrorMessage } from '../api/getErrorMessage.ts';
import type { CheckValue } from '../types/types.ts';
import type { AdminExample, Category, CheckKey, ExampleUpdate } from '../types/submission.ts';
import checkIcon from '../assets/icons/check-white.svg';
import xIcon from '../assets/icons/x-brand.svg';

const STATE_LABELS = { pending: 'Нова заявка', published: 'Опубліковано', rejected: 'Відхилено', hidden: 'Приховано' };

const CHECK_KEYS: CheckKey[] = ['entrance', 'handrails', 'width', 'threshold', 'door', 'callButton'];

function toForm(example: AdminExample) {
    return {
        altText: example.altText ?? '',
        title: example.title,
        categoryId: String(example.categoryId),
        address: example.address,
        description: example.description,
        website: example.website ?? '',
        instagram: example.instagram ?? '',
        phone: example.phone ?? '',
        checks: Object.fromEntries(CHECK_KEYS.map((key) => [key, example[key]])) as Record<CheckKey, CheckValue>,
    };
}

type Form = ReturnType<typeof toForm>;

function toPayload(form: Form): ExampleUpdate {
    return {
        altText: form.altText.trim(),
        title: form.title.trim(),
        categoryId: Number(form.categoryId),
        address: form.address.trim(),
        description: form.description.trim(),
        website: form.website.trim() || undefined,
        instagram: form.instagram.trim().replace(/^@/, '') || undefined,
        phone: form.phone.trim() || undefined,
        ...form.checks,
    };
}

export function AdminExamplePage() {
    const { id } = useParams();

    const { data: example, isLoading } = useQuery({
        queryKey: ['admin', 'example', Number(id)],
        queryFn: () => new AdminService().getExample(Number(id)),
        retry: false,
    });

    if (isLoading) return <p className={styles.loading}>Завантаження…</p>;

    if (!example) return <NotFoundPage />;

    return <ModerationForm key={example.id} example={example} />;
}

function ModerationForm({ example }: { example: AdminExample }) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const service = new AdminService();

    const [form, setForm] = useState(() => toForm(example));
    const [altError, setAltError] = useState('');
    const [isEditingChecks, setIsEditingChecks] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [message, setMessage] = useState('');

    const { data: categories = [] } = useQuery<Category[]>({
        queryKey: ['categories'],
        queryFn: () => new FetchService().getCategories(),
    });

    const finish = (state: string) => {
        queryClient.invalidateQueries({ queryKey: ['admin'] });
        navigate(state === 'pending' ? '/admin' : `/admin?state=${state}`);
    };

    const save = useMutation({
        mutationFn: () => service.updateExample(example.id, toPayload(form)),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin'] });
            setMessage('Зміни збережено');
        },
    });

    const publish = useMutation({
        mutationFn: async () => {
            await service.updateExample(example.id, toPayload(form));
            return service.publish(example.id);
        },
        onSuccess: () => finish('published'),
    });

    const reject = useMutation({
        mutationFn: () => service.reject(example.id),
        onSuccess: () => finish('rejected'),
    });

    const remove = useMutation({
        mutationFn: () => service.removeExample(example.id),
        onSuccess: () => finish(example.state),
    });

    const failed = [save, publish, reject, remove].find((m) => m.isError);
    const isBusy = [save, publish, reject, remove].some((m) => m.isPending);

    const update = (key: keyof Omit<Form, 'checks'>, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setMessage('');
        if (key === 'altText') setAltError('');
    };

    const updateCheck = (key: CheckKey, value: CheckValue) => {
        setForm((prev) => ({ ...prev, checks: { ...prev.checks, [key]: value } }));
        setMessage('');
    };

    const handlePublish = () => {
        if (!form.altText.trim()) {
            setAltError('Додайте опис фото перед публікацією');
            document.getElementById('altText')?.focus();
            return;
        }

        publish.mutate();
    };

    const counted = Object.values(form.checks).filter((value) => value !== 'na');
    const passed = counted.filter((value) => value === 'yes').length;

    return (
        <div className={styles.page}>
            <title>{`${example.title} — Модерація`}</title>

            <BackLink to={example.state === 'pending' ? '/admin' : `/admin?state=${example.state}`} text="Усі заявки" />

            <div className={styles.layout}>
                <div className={styles.main}>
                    <div className={styles.head}>
                        <p className={styles.state}>{STATE_LABELS[example.state]}</p>
                        <h1>{form.title || example.title}</h1>
                        <p className={styles.date}>Надіслано {formatDate(example.createdAt)}</p>
                    </div>

                    <img src={example.photoUrl} alt={form.altText} className={styles.photo} />

                    <TextField
                        id="altText"
                        label="Опис фото для скрінрідерів"
                        value={form.altText}
                        setValue={(value) => update('altText', value)}
                        placeholder="Напр., вузькі сходи на три сходинки і крутий пандус без поручнів"
                        helper="Обов’язково перед публікацією. Опишіть, що видно на фото"
                        multiline
                        maxLength={300}
                        error={altError}
                    />

                    <section className={styles.section} aria-labelledby="place-title">
                        <h2 id="place-title">Про місце</h2>
                        <div className={styles.row}>
                            <TextField id="title" label="Назва" value={form.title} setValue={(value) => update('title', value)} maxLength={100} />
                            <SelectField
                                id="categoryId"
                                label="Категорія"
                                value={form.categoryId}
                                setValue={(value) => update('categoryId', value)}
                                options={categories.map((c) => ({ value: String(c.id), label: c.name }))}
                                placeholder="Оберіть категорію"
                            />
                        </div>
                        <TextField id="address" label="Адреса" value={form.address} setValue={(value) => update('address', value)} maxLength={200} />
                        <TextField
                            id="description"
                            label="Опис"
                            value={form.description}
                            setValue={(value) => update('description', value)}
                            multiline
                            maxLength={1000}
                        />
                    </section>

                    <section className={styles.section} aria-labelledby="checks-title">
                        <div className={styles.sectionHead}>
                            <h2 id="checks-title">Ознаки</h2>
                            <button
                                type="button"
                                className={`${buttonStyles.button} ${buttonStyles.ghost}`}
                                aria-expanded={isEditingChecks}
                                onClick={() => setIsEditingChecks((prev) => !prev)}
                            >
                                {isEditingChecks ? 'Готово' : 'Змінити відповіді'}
                            </button>
                        </div>

                        {isEditingChecks ? (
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
                                    />
                                ))}
                            </div>
                        ) : (
                            <ChecksList checks={form.checks} />
                        )}
                    </section>

                    <section className={styles.section} aria-labelledby="contacts-title">
                        <h2 id="contacts-title">Контакти</h2>
                        <div className={styles.contacts}>
                            <TextField id="website" label="Сайт" type="url" value={form.website} setValue={(value) => update('website', value)} placeholder="https://" />
                            <TextField id="instagram" label="Instagram" value={form.instagram} setValue={(value) => update('instagram', value)} placeholder="@назва_закладу" maxLength={50} />
                            <TextField id="phone" label="Телефон" type="tel" value={form.phone} setValue={(value) => update('phone', value)} placeholder="+380" maxLength={30} />
                        </div>
                    </section>
                </div>

                <aside className={styles.aside} aria-label="Дії із заявкою">
                    <div className={styles.status}>
                        <p className={styles.caption}>
                            {example.state === 'published' ? 'Статус на сайті' : 'Після публікації отримає статус'}
                        </p>
                        <StatusBadge status={getStatus(form.checks)} />
                        <p className={styles.muted}>«Так» у {passed} з {counted.length} ознак, що стосуються місця.</p>
                    </div>

                    <hr className={styles.divider} />

                    <div className={styles.actions}>
                        {example.state !== 'published' && (
                            <button
                                type="button"
                                className={`${buttonStyles.button} ${buttonStyles.primary}`}
                                disabled={isBusy}
                                onClick={handlePublish}
                            >
                                <img src={checkIcon} alt="" className={buttonStyles.icon} />
                                <span>Зберегти й опублікувати</span>
                            </button>
                        )}
                        <div className={styles.pair}>
                            <button
                                type="button"
                                className={`${buttonStyles.button} ${buttonStyles.secondary}`}
                                disabled={isBusy}
                                onClick={() => save.mutate()}
                            >
                                Зберегти
                            </button>
                            {example.state !== 'rejected' && (
                                <button
                                    type="button"
                                    className={`${buttonStyles.button} ${buttonStyles.secondary}`}
                                    disabled={isBusy}
                                    onClick={() => reject.mutate()}
                                >
                                    {example.state === 'published' ? 'Зняти з публікації' : 'Відхилити'}
                                </button>
                            )}
                        </div>
                        <button
                            type="button"
                            className={`${buttonStyles.button} ${buttonStyles.ghost}`}
                            disabled={isBusy}
                            onClick={() => setIsDeleteOpen(true)}
                        >
                            <img src={xIcon} alt="" className={buttonStyles.icon} />
                            <span>Видалити заявку</span>
                        </button>
                    </div>

                    <div role="status">
                        {message && <Notice variant="success" title={message} text="Зміни вже в базі." />}
                    </div>
                    {failed && (
                        <Notice variant="error" title="Не вийшло" text={getErrorMessage(failed.error, 'Спробуйте ще раз.')} />
                    )}
                </aside>
            </div>

            <ConfirmDialog
                isOpen={isDeleteOpen}
                title="Видалити заявку?"
                text="Запис і фото буде видалено назавжди. Якщо приклад просто не підходить, краще його відхилити."
                confirmText="Видалити назавжди"
                isPending={remove.isPending}
                onConfirm={() => remove.mutate()}
                onClose={() => setIsDeleteOpen(false)}
            />
        </div>
    );
}
