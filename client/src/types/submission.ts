import type { Category, CheckValue, Status } from './types.ts';

export type { Category };

export type CheckKey = 'entrance' | 'handrails' | 'width' | 'threshold' | 'door' | 'callButton';

export type State = 'pending' | 'published' | 'rejected' | 'hidden';

export type NewExample = Record<CheckKey, CheckValue> & {
    title: string;
    description: string;
    address: string;
    categoryId: number;
    photoUrl: string;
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

export type ExampleUpdate = Partial<Omit<NewExample, 'photoUrl'>> & {
    altText?: string | null;
};
