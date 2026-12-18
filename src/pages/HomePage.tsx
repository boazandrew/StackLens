import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { ROUTES, buildLessonPath } from '@/constants';
import { useSimulationStore } from '@/stores';

export function HomePage() {
  const { t } = useTranslation();
  const currentStepIndex = useSimulationStore(
    (state) => state.simulation.playback.currentStepIndex,
  );
  const totalSteps = useSimulationStore((state) => state.simulation.playback.totalSteps);

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-4xl space-y-6"
    >
      <div className="space-y-3">
        <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
          {t('home.badge')}
        </span>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('home.title')}</h1>
        <p className="max-w-2xl text-base text-muted-foreground">{t('home.description')}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to={ROUTES.modules} className={buttonVariants({ className: 'gap-2' })}>
          {t('home.ctaModules')}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link
          to={buildLessonPath('client-server', 'request-response')}
          className={buttonVariants({ variant: 'outline', className: 'gap-2' })}
        >
          <BookOpen className="size-4" aria-hidden="true" />
          {t('home.ctaLesson')}
        </Link>
      </div>

      <div className="grid gap-4 pt-2 sm:grid-cols-2">
        <div className="rounded-lg border bg-card p-5">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {t('home.exampleLabel')}
          </p>
          <p className="mt-2 text-base font-medium">{t('home.exampleSentence')}</p>
        </div>

        <div className="rounded-lg border bg-card p-5">
          <h2 className="text-sm font-semibold">{t('home.simulationCardTitle')}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t('home.simulationCardDescription')}
          </p>
          <p className="mt-3 text-xs font-medium text-primary">
            {t('home.simulationStep', { current: currentStepIndex + 1, total: totalSteps })}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
