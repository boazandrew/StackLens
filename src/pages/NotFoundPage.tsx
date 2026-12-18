import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { ROUTES } from '@/constants';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <section className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-5xl font-bold tracking-tight text-primary">{t('notFound.code')}</p>
      <div className="space-y-1.5">
        <h1 className="text-xl font-semibold">{t('notFound.title')}</h1>
        <p className="text-sm text-muted-foreground">{t('notFound.description')}</p>
      </div>
      <Link to={ROUTES.home} className={buttonVariants({ className: 'gap-2' })}>
        <Home className="size-4" aria-hidden="true" />
        {t('notFound.goHome')}
      </Link>
    </section>
  );
}
