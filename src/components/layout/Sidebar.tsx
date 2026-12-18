import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Home,
  Info,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { APP_CONFIG, type NavItemConfig } from '@/config/app';
import { cn } from '@/lib/utils';

const NAV_ICONS: Record<NavItemConfig['id'], LucideIcon> = {
  home: Home,
  modules: Compass,
  lessonPreview: BookOpen,
  about: Info,
};

interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  const { t } = useTranslation();

  return (
    <>
      {isMobileOpen ? (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      ) : null}

      <aside
        id="stacklens-sidebar"
        aria-label="Primary navigation"
        className={cn(
          'fixed inset-y-0 top-14 left-0 z-20 flex flex-col border-r bg-card transition-all duration-200 lg:sticky lg:h-[calc(100vh-3.5rem)]',
          isCollapsed ? 'lg:w-16' : 'lg:w-60',
          isMobileOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:translate-x-0',
        )}
      >
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {APP_CONFIG.navigation.map((item) => {
            const Icon = NAV_ICONS[item.id];
            return (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    isCollapsed && 'lg:justify-center lg:px-2',
                  )
                }
                title={isCollapsed ? t(item.labelKey) : undefined}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span className={cn(isCollapsed && 'lg:hidden')}>{t(item.labelKey)}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden border-t p-2 lg:flex lg:justify-end">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? t('nav.expandSidebar') : t('nav.collapseSidebar')}
          >
            {isCollapsed ? (
              <ChevronRight className="size-4" aria-hidden="true" />
            ) : (
              <ChevronLeft className="size-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </aside>
    </>
  );
}
