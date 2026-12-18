import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ROUTES } from '@/constants';
import { AboutPage } from '@/pages/AboutPage';
import { HomePage } from '@/pages/HomePage';
import { LessonPage } from '@/pages/LessonPage';
import { ModuleDetailPage } from '@/pages/ModuleDetailPage';
import { ModulesPage } from '@/pages/ModulesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<AppShell />}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.modules} element={<ModulesPage />} />
          <Route path={ROUTES.moduleDetail} element={<ModuleDetailPage />} />
          <Route path={ROUTES.lesson} element={<LessonPage />} />
          <Route path={ROUTES.about} element={<AboutPage />} />
          <Route path={ROUTES.notFound} element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to={ROUTES.notFound} replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
