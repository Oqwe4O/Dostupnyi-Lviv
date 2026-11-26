import { api } from './api';
import type { NewExample } from '../types/submission.ts';

export class SuggestService {
    async uploadPhoto(photo: Blob) {
        const formData = new FormData();
        formData.append('photo', photo, 'photo.jpg');

        const response = await api.post<{ photoUrl: string }>('/examples/photo', formData);
        return response.data.photoUrl;
    }

    async createExample(data: NewExample) {
        const response = await api.post('/examples', data);
        return response.data;
    }
}
