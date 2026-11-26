import styles from '../../styles/sections/ContactFields.module.scss';
import { TextField } from '../ui/TextField.tsx';
import { formatInstagram, formatPhone } from '../../features/examples/contacts.ts';
import type { ContactValues } from '../../features/examples/contacts.ts';
import type { FormErrors } from '../../features/examples/suggestForm.ts';

interface ContactFieldsProps {
    values: ContactValues;
    onChange: (key: keyof ContactValues, value: string) => void;
    errors?: FormErrors;
}

export function ContactFields({ values, onChange, errors = {} }: ContactFieldsProps) {
    return (
        <div className={styles.contacts}>
            <TextField
                id="website"
                label="Сайт"
                type="url"
                inputMode="url"
                value={values.website}
                setValue={(value) => onChange('website', value.trim())}
                placeholder="apteka.ua"
                maxLength={200}
                error={errors.website}
            />
            <TextField
                id="instagram"
                label="Instagram"
                prefix="@"
                value={values.instagram}
                setValue={(value) => onChange('instagram', formatInstagram(value))}
                placeholder="nazva_zakladu"
                autoComplete="off"
                error={errors.instagram}
            />
            <TextField
                id="phone"
                label="Телефон"
                type="tel"
                inputMode="tel"
                prefix="+380"
                value={values.phone}
                setValue={(value) => onChange('phone', formatPhone(value))}
                placeholder="67 123 45 67"
                autoComplete="tel-national"
                error={errors.phone}
            />
        </div>
    );
}
