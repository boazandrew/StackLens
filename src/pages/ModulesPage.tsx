import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { buildModulePath } from '@/constants';

const PLACEHOLDER_MODULES = ['client-server', 'dns', 'http', 'caching', 'load-balancer'] as const;

export function ModulesPage() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight">{t('modules.title')}</h1>
        <p className="text-sm text-muted-foreground">{t('modules.description')}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PLACEHOLDER_MODULES.map((moduleId) => (
          <div
            key={moduleId}
            className="flex flex-col justify-between rounded-lg border bg-card p-4"
          >
            <p className="font-mono text-sm font-medium">{moduleId}</p>
            <Link
              to={buildModulePath(moduleId)}
              className={buttonVariants({
                variant: 'outline',
                size: 'sm',
                className: 'mt-4 w-fit gap-1.5',
              })}
            >
              {t('modules.viewModule')}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
