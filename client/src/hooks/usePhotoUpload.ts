import { useRef, useState } from 'react';
import { compressPhoto } from '../features/examples/compressPhoto.ts';
import { SuggestService } from '../api/suggestService.ts';
import { getErrorMessage } from '../api/getErrorMessage.ts';

export function usePhotoUpload(onUploaded: (url: string) => void) {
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
            onUploaded(url);
        } catch (err) {
            setUploadError(getErrorMessage(err, 'Перевірте інтернет і спробуйте ще раз.'));
        } finally {
            setIsUploading(false);
        }
    };

    return { inputRef, isUploading, uploadError, openPicker, handleChange };
}
