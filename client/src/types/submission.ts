import type { Category, CheckValue, ExamplePhoto, Status } from './types.ts';

export type { Category };

export type CheckKey = 'entrance' | 'handrails' | 'width' | 'threshold' | 'door' | 'callButton';

export type State = 'pending' | 'published' | 'rejected' | 'hidden';

export type NewExample = Record<CheckKey, CheckValue> & {
    title: string;
    description: string;
    address: string;
    categoryId: number;
    photoUrl: string;
    photos?: string[];
    website?: string | null;
    instagram?: string | null;
    phone?: string | null;
};

export type AdminExample = Record<CheckKey, CheckValue> & {
    id: number;
    slug: string | null;
    title: string;
    description: string;
    address: string;
    photoUrl: string;
    altText: string | null;
    photos: ExamplePhoto[];
    website: string | null;
    instagram: string | null;
    phone: string | null;
    status: Status | null;
    state: State;
    categoryId: number;
    category: Category;
    createdAt: string;
    publishedAt: string | null;
};

export type ExampleUpdate = Partial<Omit<NewExample, 'photoUrl' | 'photos'>> & {
    altText?: string | null;
    photos?: { url: string; altText: string | null }[];
};
