import { Button } from '@/components/ui/button';

type ErrorFallbackProps = {
  message?: string;
  onRetry?: () => void;
};

export const ErrorFallback = ({
  message = 'Something went wrong.',
  onRetry,
}: ErrorFallbackProps) => (
  <div role="alert" className="flex flex-col items-center gap-4 text-center text-white">
    <span className="text-6xl" aria-hidden>
      🙃
    </span>
    <p className="max-w-sm text-xl font-semibold">{message}</p>
    {onRetry && <Button onClick={onRetry}>Try again</Button>}
  </div>
);
