import { Component, type ErrorInfo, type ReactNode } from 'react';
import { withTranslation, type WithTranslation } from 'react-i18next';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ErrorBoundaryOwnProps {
  children: ReactNode;
}

type ErrorBoundaryProps = ErrorBoundaryOwnProps & WithTranslation;

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

class ErrorBoundaryBase extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Unhandled UI error caught by ErrorBoundary:', error, errorInfo);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: null });
  };

  public render(): ReactNode {
    const { hasError, errorMessage } = this.state;
    const { children, t } = this.props;

    if (hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-6 py-12 text-center"
        >
          <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertTriangle className="size-6" aria-hidden="true" />
          </div>
          <div className="max-w-md space-y-1.5">
            <h1 className="text-xl font-semibold tracking-tight">{t('errorBoundary.title')}</h1>
            <p className="text-sm text-muted-foreground">{t('errorBoundary.description')}</p>
            {errorMessage ? (
              <p className="mt-3 rounded-md bg-muted px-3 py-2 font-mono text-xs text-muted-foreground">
                {errorMessage}
              </p>
            ) : null}
          </div>
          <Button type="button" onClick={this.handleReset} className="gap-2">
            <RotateCcw className="size-4" aria-hidden="true" />
            {t('errorBoundary.retry')}
          </Button>
        </div>
      );
    }

    return children;
  }
}

export const ErrorBoundary = withTranslation('common')(ErrorBoundaryBase);
