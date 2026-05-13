import { Loader2 } from 'lucide-react';
import { classNames } from '../../utils/helpers';

const sizes = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8',
  lg: 'w-12 h-12'
};

export function LoadingSpinner({ size = 'md', message, className }) {
  return (
    <div className={classNames('flex flex-col items-center', className)} role="status">
      <Loader2 className={classNames(sizes[size], 'animate-spin text-brand-primary')} aria-hidden="true" />
      {message && (
        <p className="mt-3 text-gray-600 dark:text-gray-400 text-sm">{message}</p>
      )}
      <span className="sr-only">Loading</span>
    </div>
  );
}
