import styles from '../../styles/sections/PlaceFields.module.scss';
import { TextField } from '../ui/TextField.tsx';
import { SelectField } from '../ui/SelectField.tsx';
import type { Category } from '../../types/types.ts';
import type { FormErrors } from '../../features/examples/suggestForm.ts';

export type PlaceValues = {
    title: string;
    categoryId: string;
    address: string;
    description: string;
};

interface PlaceFieldsProps {
    values: PlaceValues;
    categories: Category[];
    onChange: (key: keyof PlaceValues, value: string) => void;
    errors?: FormErrors;
}

export function PlaceFields({ values, categories, onChange, errors = {} }: PlaceFieldsProps) {
    return (
        <>
            <div className={styles.row}>
                <TextField
                    id="title"
                    label="Назва"
                    value={values.title}
                    setValue={(value) => onChange('title', value)}
                    placeholder="Напр., Аптека на Городоцькій"
                    maxLength={100}
                    error={errors.title}
                />
                <SelectField
                    id="categoryId"
                    label="Категорія"
                    value={values.categoryId}
                    setValue={(value) => onChange('categoryId', value)}
                    options={categories.map((c) => ({ value: String(c.id), label: c.name }))}
                    placeholder="Оберіть категорію"
                    error={errors.categoryId}
                />
            </div>
            <TextField
                id="address"
                label="Адреса"
                value={values.address}
                setValue={(value) => onChange('address', value)}
                placeholder="вул. Городоцька, 15"
                helper="Лише вулиця й номер, «Львів» додамо самі"
                maxLength={200}
                autoComplete="street-address"
                error={errors.address}
            />
            <TextField
                id="description"
                label="Опис"
                value={values.description}
                setValue={(value) => onChange('description', value)}
                placeholder="Що саме вдале чи невдале? Напр., пандус крутий і без поручнів"
                helper="Необов’язково"
                multiline
                maxLength={1000}
                error={errors.description}
            />
        </>
    );
}
