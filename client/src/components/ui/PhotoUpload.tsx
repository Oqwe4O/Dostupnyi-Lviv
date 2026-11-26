import { useRef, useState } from 'react';
import styles from '../../styles/ui/PhotoUpload.module.scss';
import buttonStyles from '../../styles/ui/Button.module.scss';
import imageIcon from '../../assets/icons/image-brand.svg';
import loaderIcon from '../../assets/icons/loader-brand.svg';
import alertIcon from '../../assets/icons/alert-bad.svg';
import checkIcon from '../../assets/icons/check-good.svg';
import refreshIcon from '../../assets/icons/refresh-brand.svg';
import { compressPhoto } from '../../features/examples/compressPhoto.ts';
import { SuggestService } from '../../api/suggestService.ts';
import { getErrorMessage } from '../../api/getErrorMessage.ts';

interface PhotoUploadProps {
    photoUrl: string;
    setPhotoUrl: (url: string) => void;
    error?: string;
}

export function PhotoUpload({ photoUrl, setPhotoUrl, error }: PhotoUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadError, setUploadError] = useState('');

    const openPicker = () => inputRef.current?.click();

    const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;

        setIsUploading(true);
        setUploadError('');

        let photo: Blob;

        try {
            photo = await compressPhoto(file);
        } catch {
            setUploadError('Не вдалося відкрити це фото. Оберіть знімок у форматі JPG, PNG або WebP.');
            setIsUploading(false);
            return;
        }

        try {
            const url = await new SuggestService().uploadPhoto(photo);
            setPhotoUrl(url);
        } catch (err) {
            setUploadError(getErrorMessage(err, 'Перевірте інтернет і спробуйте ще раз.'));
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className={styles.upload}>
            <input
                ref={inputRef}
                id="photo"
                type="file"
                accept="image/*"
                className="visually-hidden"
                tabIndex={-1}
                aria-hidden="true"
                onChange={handleChange}
            />

            {isUploading && (
                <div className={styles.drop} role="status">
                    <img src={loaderIcon} alt="" className={`${styles.bigIcon} ${styles.spin}`} />
                    <p className={styles.text}>Стискаємо й завантажуємо фото…</p>
                </div>
            )}

            {!isUploading && uploadError && !photoUrl && (
                <div className={`${styles.drop} ${styles.failed}`} role="alert">
                    <img src={alertIcon} alt="" className={styles.bigIcon} />
                    <p className={styles.title}>Не вдалося завантажити фото</p>
                    <p className={styles.caption}>{uploadError}</p>
                    <button type="button" className={`${buttonStyles.button} ${buttonStyles.secondary}`} onClick={openPicker}>
                        <img src={refreshIcon} alt="" className={buttonStyles.icon} />
                        <span>Спробувати ще раз</span>
                    </button>
                </div>
            )}

            {!isUploading && photoUrl && (
                <div className={styles.done}>
                    <img src={photoUrl} alt="Додане фото" className={styles.preview} />
                    {uploadError && (
                        <p className={styles.error} role="alert">
                            <img src={alertIcon} alt="" className={styles.smallIcon} />
                            Не вдалося замінити фото, лишили попереднє. {uploadError}
                        </p>
                    )}
                    <div className={styles.meta}>
                        <img src={checkIcon} alt="" className={styles.smallIcon} />
                        <span className={styles.caption}>Фото додано</span>
                        <button type="button" className={`${buttonStyles.button} ${buttonStyles.ghost} ${styles.replace}`} onClick={openPicker}>
                            <img src={refreshIcon} alt="" className={buttonStyles.icon} />
                            <span>Замінити</span>
                        </button>
                    </div>
                </div>
            )}

            {!isUploading && !uploadError && !photoUrl && (
                <button
                    type="button"
                    className={`${styles.drop} ${styles.empty} ${error ? styles.failed : ''}`}
                    aria-describedby={error ? 'photo-error' : undefined}
                    onClick={openPicker}
                >
                    <img src={imageIcon} alt="" className={styles.bigIcon} />
                    <span className={styles.action}>Додати фото</span>
                    <span className={styles.caption}>Сфотографуйте або оберіть з галереї</span>
                </button>
            )}

            {error && !photoUrl && !isUploading && (
                <p id="photo-error" className={styles.error}>
                    <img src={alertIcon} alt="" className={styles.smallIcon} />
                    {error}
                </p>
            )}
        </div>
    );
}
