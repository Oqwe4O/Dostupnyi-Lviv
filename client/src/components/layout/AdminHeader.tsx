import { Link, useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import styles from '../../styles/layout/AdminHeader.module.scss';
import buttonStyles from '../../styles/ui/Button.module.scss';
import logo from '../../assets/logo/ucu-logo.svg';
import emblem from '../../assets/logo/ucu-emblem.svg';
import externalIcon from '../../assets/icons/external-brand.svg';
import { AdminService } from '../../api/adminService.ts';

export function AdminHeader() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const logout = useMutation({
        mutationFn: () => new AdminService().logout(),
        onSuccess: () => {
            navigate('/admin');
            queryClient.resetQueries({ queryKey: ['admin'] });
        },
    });

    return (
        <header className={styles.header}>
            <a href="#main" className={styles.skipLink}>Перейти до змісту</a>

            <Link to="/admin" className={styles.brand}>
                <picture>
                    <source media="(max-width: 768px)" srcSet={emblem} />
                    <img src={logo} alt="Український католицький університет" className={styles.logo} />
                </picture>
                <span className={styles.divider} />
                <span className={styles.name}>
                    <span className={styles.title}>Доступний Львів</span>
                    <span className={styles.subtitle}>Модерація</span>
                </span>
            </Link>

            <div className={styles.actions}>
                <a href="/" target="_blank" rel="noreferrer" className={`${buttonStyles.button} ${buttonStyles.ghost} ${styles.siteLink}`}>
                    <img src={externalIcon} alt="" className={buttonStyles.icon} />
                    <span className={styles.siteLabel}>Відкрити сайт</span>
                    <span className="visually-hidden">(відкриється в новій вкладці)</span>
                </a>
                <button
                    type="button"
                    className={`${buttonStyles.button} ${buttonStyles.secondary} ${styles.logout}`}
                    disabled={logout.isPending}
                    onClick={() => logout.mutate()}
                >
                    Вийти
                </button>
            </div>
        </header>
    );
}
