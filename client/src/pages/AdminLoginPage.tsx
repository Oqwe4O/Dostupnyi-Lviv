import { useState } from 'react';
import { Link } from 'react-router';
import { isAxiosError } from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import styles from '../styles/pages/AdminLoginPage.module.scss';
import buttonStyles from '../styles/ui/Button.module.scss';
import { TextField } from '../components/ui/TextField.tsx';
import { AdminService } from '../api/adminService.ts';
import { getErrorMessage } from '../api/getErrorMessage.ts';
import logo from '../assets/logo/ucu-logo.svg';
import backIcon from '../assets/icons/back-brand.svg';

export function AdminLoginPage() {
    const queryClient = useQueryClient();
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const login = useMutation({
        mutationFn: () => new AdminService().login(password),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'me'] }),
        onError: (err) => {
            const isWrong = isAxiosError(err) && err.response?.status === 401;
            setError(isWrong ? 'Невірний пароль' : getErrorMessage(err, 'Не вдалося увійти. Спробуйте ще раз.'));
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!password) {
            setError('Введіть пароль');
            return;
        }

        login.mutate();
    };

    return (
        <main className={styles.page}>
            <title>Вхід для модераторів — Доступний Львів</title>

            <img src={logo} alt="Український католицький університет" className={styles.logo} />

            <form className={styles.card} noValidate onSubmit={handleSubmit}>
                <h1 className={styles.title}>Вхід для модераторів</h1>
                <p className={styles.text}>Лише для команди курсу. Якщо ви тут випадково, поверніться на головну.</p>
                <TextField
                    id="password"
                    label="Пароль"
                    type="password"
                    value={password}
                    setValue={(value) => {
                        setPassword(value);
                        setError('');
                    }}
                    autoComplete="current-password"
                    error={error}
                />
                <button
                    type="submit"
                    className={`${buttonStyles.button} ${buttonStyles.primary}`}
                    disabled={login.isPending}
                >
                    {login.isPending ? 'Входимо…' : 'Увійти'}
                </button>
            </form>

            <Link to="/" className={`${buttonStyles.button} ${buttonStyles.ghost}`}>
                <img src={backIcon} alt="" className={buttonStyles.icon} />
                <span>На головну</span>
            </Link>
        </main>
    );
}
