import { api } from './api';
import type { AdminExample, ExampleUpdate, State } from '../types/submission.ts';

export class AdminService {
    async me() {
        const response = await api.get('/admin/me');
        return response.data;
    }

    async login(password: string) {
        const response = await api.post('/admin/login', { password });
        return response.data;
    }

    async logout() {
        const response = await api.post('/admin/logout');
        return response.data;
    }

    async getExamples(state: State) {
        const response = await api.get<AdminExample[]>('/admin/examples', { params: { state } });
        return response.data;
    }

    async getExample(id: number) {
        const response = await api.get<AdminExample>(`/admin/examples/${id}`);
        return response.data;
    }

    async updateExample(id: number, data: ExampleUpdate) {
        const response = await api.patch<AdminExample>(`/admin/examples/${id}`, data);
        return response.data;
    }

    async publish(id: number) {
        const response = await api.post(`/admin/examples/${id}/publish`);
        return response.data;
    }

    async reject(id: number) {
        const response = await api.post(`/admin/examples/${id}/reject`);
        return response.data;
    }

    async removeExample(id: number) {
        const response = await api.delete(`/admin/examples/${id}`);
        return response.data;
    }
}
