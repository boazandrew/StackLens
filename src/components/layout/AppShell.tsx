import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { STORAGE_KEYS } from '@/constants';
import { storageService } from '@/services/storage/localStorage';

export function AppShell() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState<boolean>(
    () => storageService.getItem(STORAGE_KEYS.sidebarCollapsed) === 'true',
  );

  const handleToggleCollapse = (): void => {
    setIsCollapsed((prev) => {
      const next = !prev;
      storageService.setItem(STORAGE_KEYS.sidebarCollapsed, String(next));
      return next;
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
      />

      <div className="flex flex-1">
        <Sidebar
          isCollapsed={isCollapsed}
          isMobileOpen={isMobileMenuOpen}
          onToggleCollapse={handleToggleCollapse}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        <main className="min-w-0 flex-1 p-4 md:p-6 lg:p-8">
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
