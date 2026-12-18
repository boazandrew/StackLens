import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSimulationStore } from '@/stores';

export function LessonPage() {
  const { moduleId = 'client-server', lessonId = 'request-response' } = useParams();
  const { t } = useTranslation();

  const currentStepIndex = useSimulationStore(
    (state) => state.simulation.playback.currentStepIndex,
  );
  const totalSteps = useSimulationStore((state) => state.simulation.playback.totalSteps);
  const stepForward = useSimulationStore((state) => state.stepForward);
  const stepBackward = useSimulationStore((state) => state.stepBackward);
  const resetSimulation = useSimulationStore((state) => state.resetSimulation);

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight">{t('lesson.title')}</h1>
        <p className="font-mono text-xs text-muted-foreground">
          {t('lesson.meta', { moduleId, lessonId })}
        </p>
        <p className="text-sm text-muted-foreground">{t('lesson.description')}</p>
      </div>

      <div className="rounded-lg border bg-card p-6">
        <p className="text-base font-medium">{t('lesson.exampleSentence')}</p>
        <p className="mt-2 text-sm font-medium text-primary" data-testid="simulation-step">
          {t('lesson.currentStep', { step: `${currentStepIndex + 1} / ${totalSteps}` })}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={stepBackward}
            disabled={currentStepIndex === 0}
            className="gap-1.5"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            {t('lesson.stepBack')}
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={stepForward}
            disabled={currentStepIndex >= totalSteps - 1}
            className="gap-1.5"
          >
            {t('lesson.stepForward')}
            <ChevronRight className="size-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={resetSimulation}
            className="gap-1.5"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            {t('lesson.reset')}
          </Button>
        </div>
      </div>
    </section>
  );
}
