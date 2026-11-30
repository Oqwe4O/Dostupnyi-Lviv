import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import styles from '../styles/pages/AdminExamplePage.module.scss';
import buttonStyles from '../styles/ui/Button.module.scss';
import { BackLink } from '../components/ui/BackLink.tsx';
import { TextField } from '../components/ui/TextField.tsx';
import { ChecksList } from '../components/ui/ChecksList.tsx';
import { ConfirmDialog } from '../components/ui/ConfirmDialog.tsx';
import { EmptyState } from '../components/ui/EmptyState.tsx';
import { PlaceFields } from '../components/sections/PlaceFields.tsx';
import { ChecksFields } from '../components/sections/ChecksFields.tsx';
import { ContactFields } from '../components/sections/ContactFields.tsx';
import { ModerationActions } from '../components/sections/ModerationActions.tsx';
import { AdminPhotos } from '../components/sections/AdminPhotos.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';
import { STATE_LABELS, adminListUrl, toForm, toPayload } from '../features/examples/moderationForm.ts';
import type { ModerationForm as Form } from '../features/examples/moderationForm.ts';
import { formatDate } from '../features/examples/formatDate.ts';
import { validateContacts } from '../features/examples/contacts.ts';
import { validatePlace } from '../features/examples/suggestForm.ts';
import type { FormErrors } from '../features/examples/suggestForm.ts';
import { AdminService } from '../api/adminService.ts';
import { FetchService } from '../api/fetchService.ts';
import type { CheckValue } from '../types/types.ts';
import type { AdminExample, CheckKey, State } from '../types/submission.ts';

export function AdminExamplePage() {
    const { id } = useParams();

    const { data: example, isLoading, error, refetch } = useQuery({
        queryKey: ['admin', 'example', Number(id)],
        queryFn: () => new AdminService().getExample(Number(id)),
        retry: false,
    });

    if (isLoading) return <p className={styles.loading}>Завантаження…</p>;

    if (error && !(isAxiosError(error) && error.response?.status === 404)) {
        return (
            <div className={styles.page}>
                <EmptyState
                    variant={navigator.onLine ? 'error' : 'offline'}
                    title={navigator.onLine ? 'Не вдалося завантажити заявку' : 'Немає інтернету'}
                    text="Перевірте з’єднання і спробуйте ще раз."
                    actionText="Спробувати ще"
                    onAction={() => refetch()}
                />
            </div>
        );
    }

    if (!example) return <NotFoundPage />;

    return <ModerationForm key={example.id} example={example} />;
}

function ModerationForm({ example }: { example: AdminExample }) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const service = new AdminService();

    const [form, setForm] = useState(() => toForm(example));
    const [altError, setAltError] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});
    const busy = useRef(false);
    const [isEditingChecks, setIsEditingChecks] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [message, setMessage] = useState('');

    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: () => new FetchService().getCategories(),
    });

    const refresh = () => {
        for (const key of ['admin', 'examples', 'example', 'stats']) {
            queryClient.invalidateQueries({ queryKey: [key] });
        }
    };

    const finish = (state: State) => {
        refresh();
        navigate(adminListUrl(state));
    };

    const release = () => {
        busy.current = false;
    };

    const start = () => {
        if (busy.current) return false;
        busy.current = true;
        return true;
    };

    const save = useMutation({
        mutationFn: () => service.updateExample(example.id, toPayload(form)),
        onSuccess: () => {
            refresh();
            setMessage('Зміни збережено');
        },
        onSettled: release,
    });

    const publish = useMutation({
        mutationFn: async () => {
            await service.updateExample(example.id, toPayload(form));
            return service.publish(example.id);
        },
        onSuccess: () => finish('published'),
        onSettled: release,
    });

    const reject = useMutation({
        mutationFn: () => service.reject(example.id),
        onSuccess: () => finish('rejected'),
        onSettled: release,
    });

    const remove = useMutation({
        mutationFn: () => service.removeExample(example.id),
        onSuccess: () => finish(example.state),
        onSettled: release,
    });

    const mutations = [save, publish, reject, remove];
    const failed = mutations.find((m) => m.isError);
    const isBusy = mutations.some((m) => m.isPending);

    const update = (key: keyof Omit<Form, 'checks' | 'photos'>, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setMessage('');
        setErrors((prev) => ({ ...prev, [key]: undefined }));
        if (key === 'altText') setAltError('');
    };

    const hasErrors = () => {
        const found = { ...validatePlace(form), ...validateContacts(form) };
        setErrors(found);

        if (Object.keys(found).length > 0) {
            document.getElementById(Object.keys(found)[0])?.focus();
            return true;
        }

        return false;
    };

    const handleSave = () => {
        if (hasErrors() || !start()) return;
        save.mutate();
    };

    const handleReject = () => {
        if (start()) reject.mutate();
    };

    const handleDelete = () => {
        if (start()) remove.mutate();
    };

    const updatePhotoAlt = (index: number, value: string) => {
        setForm((prev) => ({
            ...prev,
            photos: prev.photos.map((photo, i) => (i === index ? { ...photo, altText: value } : photo)),
        }));
        setMessage('');
        setErrors((prev) => ({ ...prev, [`photo-alt-${index}`]: undefined }));
    };

    const removePhoto = (index: number) => {
        setForm((prev) => ({ ...prev, photos: prev.photos.filter((_, i) => i !== index) }));
        setMessage('');
        setErrors({});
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

        const photoErrors: FormErrors = {};

        form.photos.forEach((photo, index) => {
            if (!photo.altText.trim()) photoErrors[`photo-alt-${index}`] = 'Додайте опис фото перед публікацією';
        });

        if (Object.keys(photoErrors).length > 0) {
            setErrors(photoErrors);
            document.getElementById(Object.keys(photoErrors)[0])?.focus();
            return;
        }

        if (hasErrors() || !start()) return;
        publish.mutate();
    };

    return (
        <div className={styles.page}>
            <title>{`${example.title} — Модерація`}</title>

            <BackLink to={adminListUrl(example.state)} text="Усі заявки" />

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

                    {form.photos.length > 0 && (
                        <section className={styles.section} aria-labelledby="photos-title">
                            <h2 id="photos-title">Додаткові фото</h2>
                            <AdminPhotos photos={form.photos} errors={errors} onAltChange={updatePhotoAlt} onRemove={removePhoto} />
                        </section>
                    )}

                    <section className={styles.section} aria-labelledby="place-title">
                        <h2 id="place-title">Про місце</h2>
                        <PlaceFields values={form} categories={categories} onChange={update} errors={errors} />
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
                            <ChecksFields checks={form.checks} onChange={updateCheck} />
                        ) : (
                            <ChecksList checks={form.checks} />
                        )}
                    </section>

                    <section className={styles.section} aria-labelledby="contacts-title">
                        <h2 id="contacts-title">Контакти</h2>
                        <ContactFields values={form} onChange={update} errors={errors} />
                    </section>
                </div>

                <ModerationActions
                    state={example.state}
                    checks={form.checks}
                    isBusy={isBusy}
                    message={message}
                    error={failed ? failed.error : null}
                    onPublish={handlePublish}
                    onSave={handleSave}
                    onReject={handleReject}
                    onDelete={() => setIsDeleteOpen(true)}
                />
            </div>

            <ConfirmDialog
                isOpen={isDeleteOpen}
                title="Видалити заявку?"
                text="Запис і фото буде видалено назавжди. Якщо приклад просто не підходить, краще його відхилити."
                confirmText="Видалити назавжди"
                isPending={remove.isPending}
                onConfirm={handleDelete}
                onClose={() => setIsDeleteOpen(false)}
            />
        </div>
    );
}
