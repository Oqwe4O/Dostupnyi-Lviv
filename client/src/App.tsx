import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/layout/Layout';
import { AdminLayout } from './components/layout/AdminLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CriteriaPage } from './pages/CriteriaPage';
import { ExamplePage } from './pages/ExamplePage';
import { SuggestPage } from './pages/SuggestPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminRequestsPage } from './pages/AdminRequestsPage';
import { AdminExamplePage } from './pages/AdminExamplePage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="about" element={<AboutPage />} />
                    <Route path="criteria" element={<CriteriaPage />} />
                    <Route path="examples" element={<Navigate to="/" replace />} />
                    <Route path="examples/:slug" element={<ExamplePage />} />
                    <Route path="add" element={<SuggestPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
                <Route path="admin" element={<AdminLayout />}>
                    <Route index element={<AdminRequestsPage />} />
                    <Route path="examples/:id" element={<AdminExamplePage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
