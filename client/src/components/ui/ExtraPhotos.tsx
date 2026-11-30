import styles from '../../styles/ui/ExtraPhotos.module.scss';
import imageIcon from '../../assets/icons/image-brand.svg';
import loaderIcon from '../../assets/icons/loader-brand.svg';
import alertIcon from '../../assets/icons/alert-bad.svg';
import xIcon from '../../assets/icons/x.svg';
import { usePhotoUpload } from '../../hooks/usePhotoUpload.ts';

export const MAX_EXTRA_PHOTOS = 2;

interface ExtraPhotosProps {
    photos: string[];
    onAdd: (url: string) => void;
    onRemove: (url: string) => void;
}

export function ExtraPhotos({ photos, onAdd, onRemove }: ExtraPhotosProps) {
    const { inputRef, isUploading, uploadError, openPicker, handleChange } = usePhotoUpload(onAdd);

    const left = MAX_EXTRA_PHOTOS - photos.length;

    return (
        <div className={styles.extra}>
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="visually-hidden"
                tabIndex={-1}
                aria-hidden="true"
                onChange={handleChange}
            />

            <p className={styles.hint}>
                {left > 0
                    ? `Можна додати ще ${left} фото: пандус зблизька, двері, інтерʼєр. Необовʼязково.`
                    : 'Додано максимум фото.'}
            </p>

            <ul className={styles.grid}>
                {photos.map((url, index) => (
                    <li key={url} className={styles.item}>
                        <img src={url} alt={`Додаткове фото ${index + 1}`} className={styles.thumb} />
                        <button
                            type="button"
                            className={styles.remove}
                            aria-label={`Прибрати додаткове фото ${index + 1}`}
                            onClick={() => onRemove(url)}
                        >
                            <img src={xIcon} alt="" className={styles.removeIcon} />
                        </button>
                    </li>
                ))}

                {isUploading && (
                    <li className={styles.tile} role="status">
                        <img src={loaderIcon} alt="" className={`${styles.icon} ${styles.spin}`} />
                        <span className={styles.caption}>Завантажуємо…</span>
                    </li>
                )}

                {!isUploading && left > 0 && (
                    <li>
                        <button type="button" className={`${styles.tile} ${styles.add}`} onClick={openPicker}>
                            <img src={imageIcon} alt="" className={styles.icon} />
                            <span className={styles.action}>Додати ще фото</span>
                        </button>
                    </li>
                )}
            </ul>

            {uploadError && (
                <p className={styles.error} role="alert">
                    <img src={alertIcon} alt="" className={styles.smallIcon} />
                    {uploadError}
                </p>
            )}
        </div>
    );
}
