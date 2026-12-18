import { useTranslation } from 'react-i18next';

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">{t('about.title')}</h1>
        <p className="text-sm text-muted-foreground">{t('about.description')}</p>
      </div>

      <div className="rounded-lg border bg-card p-5">
        <h2 className="text-base font-semibold">{t('about.architectureTitle')}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t('about.architectureBody')}</p>
      </div>
    </section>
  );
}
