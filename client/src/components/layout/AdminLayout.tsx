import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { AdminHeader } from './AdminHeader.tsx';
import { AdminLoginPage } from '../../pages/AdminLoginPage.tsx';
import { AdminService } from '../../api/adminService.ts';

export function AdminLayout() {
    const { pathname } = useLocation();

    const { isLoading, isError } = useQuery({
        queryKey: ['admin', 'me'],
        queryFn: () => new AdminService().me(),
        retry: false,
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    if (isLoading) return null;

    if (isError) return <AdminLoginPage />;

    return (
        <>
            <AdminHeader />
            <main id="main" tabIndex={-1}>
                <Outlet />
            </main>
        </>
    );
}
