import { classNames } from '../../utils/helpers';

export function ProgressBar({ value = 0, max = 100, className, size = 'md' }) {
  const percent = Math.min(Math.round((value / max) * 100), 100);
  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };

  return (
    <div
      className={classNames('w-full bg-gray-200 dark:bg-gray-700 border border-gray-500/40 overflow-hidden', heights[size], className)}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${percent}% complete`}
    >
      <div
        className="h-full bg-brand-primary transition-all duration-500"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
