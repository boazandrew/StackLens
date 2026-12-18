import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { ROUTES, buildLessonPath } from '@/constants';

export function ModuleDetailPage() {
  const { moduleId = 'client-server' } = useParams();
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <Link
        to={ROUTES.modules}
        className={buttonVariants({ variant: 'ghost', size: 'sm', className: '-ml-2 gap-1.5' })}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t('modules.backToModules')}
      </Link>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">
          {t('modules.detailTitle', { moduleId })}
        </h1>
        <p className="text-sm text-muted-foreground">{t('modules.detailDescription')}</p>
      </div>

      <Link
        to={buildLessonPath(moduleId, 'overview')}
        className={buttonVariants({ className: 'gap-2' })}
      >
        <BookOpen className="size-4" aria-hidden="true" />
        {t('modules.openLesson')}
      </Link>
    </section>
  );
}
