import { useTranslation } from 'react-i18next';
import { Globe, Layers, Menu, Moon, Sun, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SupportedLanguage } from '@/constants';
import { useThemeStore } from '@/stores';

interface HeaderProps {
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export function Header({ isMobileMenuOpen, onToggleMobileMenu }: HeaderProps) {
  const { t, i18n } = useTranslation();
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const activeLanguage: SupportedLanguage = i18n.resolvedLanguage === 'ta' ? 'ta' : 'en';

  const handleLanguageChange = (language: SupportedLanguage): void => {
    void i18n.changeLanguage(language);
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background/95 px-4 backdrop-blur lg:px-6">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onToggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-controls="stacklens-sidebar"
          aria-label={isMobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
        >
          {isMobileMenuOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </Button>

        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Layers className="size-4" aria-hidden="true" />
          </div>
          <span className="text-base font-semibold tracking-tight">{t('app.name')}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div
          className="inline-flex items-center rounded-md bg-muted p-0.5"
          role="group"
          aria-label={t('controls.language')}
        >
          <Globe className="mx-1.5 size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Button
            type="button"
            variant={activeLanguage === 'en' ? 'secondary' : 'ghost'}
            size="sm"
            className="h-7 px-2.5 text-xs"
            onClick={() => handleLanguageChange('en')}
            aria-pressed={activeLanguage === 'en'}
          >
            {t('controls.english')}
          </Button>
          <Button
            type="button"
            variant={activeLanguage === 'ta' ? 'secondary' : 'ghost'}
            size="sm"
            className="h-7 px-2.5 text-xs"
            onClick={() => handleLanguageChange('ta')}
            aria-pressed={activeLanguage === 'ta'}
          >
            {t('controls.tamil')}
          </Button>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? t('controls.switchToLight') : t('controls.switchToDark')}
          title={theme === 'dark' ? t('controls.switchToLight') : t('controls.switchToDark')}
        >
          {theme === 'dark' ? (
            <Sun className="size-4" aria-hidden="true" />
          ) : (
            <Moon className="size-4" aria-hidden="true" />
          )}
        </Button>
      </div>
    </header>
  );
}
