import { useEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout() {
    const { pathname } = useLocation();
    const navigationType = useNavigationType();

    useEffect(() => {
        if (navigationType !== 'POP') window.scrollTo(0, 0);
    }, [pathname, navigationType]);

    return (
        <>
            <Header />
            <main id="main" tabIndex={-1}>
                <Outlet />
            </main>
            <Footer />
        </>
    );
}
