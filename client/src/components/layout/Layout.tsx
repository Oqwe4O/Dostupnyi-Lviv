import { Outlet } from 'react-router';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout() {
    return (
        <>
            <Header />
            {/* id потрібен для посилання «Перейти до змісту» в хедері */}
            <main id="main">
                <Outlet />
            </main>
            <Footer />
        </>
    );
}
