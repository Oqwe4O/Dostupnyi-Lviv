import { api } from './api';
import type { Category, Example, ExamplesFilters, ExamplesPage } from '../types/types.ts';

export class FetchService {

    async getExamples(filters: ExamplesFilters = {}) {
        const response = await api.get<ExamplesPage>('/examples', { params: filters });
        return response.data;
    }

    async getExample(slug: string) {
        const response = await api.get<Example>(`/examples/${slug}`);
        return response.data;
    }

    async getCategories() {
        const response = await api.get<Category[]>('/categories');
        return response.data;
    }

    async addReaction(id: number, deviceId: string) {
        const response = await api.post<{ reactions: number }>(`/examples/${id}/reaction`, { deviceId });
        return response.data;
    }

    async removeReaction(id: number, deviceId: string) {
        const response = await api.delete<{ reactions: number }>(`/examples/${id}/reaction`, { params: { deviceId } });
        return response.data;
    }
}
