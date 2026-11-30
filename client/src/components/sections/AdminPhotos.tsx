import styles from '../../styles/sections/AdminPhotos.module.scss';
import buttonStyles from '../../styles/ui/Button.module.scss';
import { TextField } from '../ui/TextField.tsx';
import type { PhotoForm } from '../../features/examples/moderationForm.ts';
import type { FormErrors } from '../../features/examples/suggestForm.ts';

interface AdminPhotosProps {
    photos: PhotoForm[];
    errors: FormErrors;
    onAltChange: (index: number, value: string) => void;
    onRemove: (index: number) => void;
}

export function AdminPhotos({ photos, errors, onAltChange, onRemove }: AdminPhotosProps) {
    return (
        <ul className={styles.list}>
            {photos.map((photo, index) => (
                <li key={photo.url} className={styles.item}>
                    <img src={photo.url} alt={photo.altText} className={styles.photo} />
                    <div className={styles.fields}>
                        <TextField
                            id={`photo-alt-${index}`}
                            label={`Опис додаткового фото ${index + 1}`}
                            value={photo.altText}
                            setValue={(value) => onAltChange(index, value)}
                            placeholder="Напр., двері відчиняються назовні, поріг близько 3 см"
                            multiline
                            maxLength={300}
                            error={errors[`photo-alt-${index}`]}
                        />
                        <button
                            type="button"
                            className={`${buttonStyles.button} ${buttonStyles.ghost} ${styles.remove}`}
                            onClick={() => onRemove(index)}
                        >
                            Прибрати фото {index + 1}
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}
