import { Card } from '../common/Card';
import { ProgressBar } from '../common/ProgressBar';
import { formatMinutes } from '../../utils/helpers';

export function ProgressSummary({ progress, curriculum }) {
  const remaining = curriculum.estimatedTotalTime
    ? Math.round(curriculum.estimatedTotalTime * (1 - progress.percent / 100))
    : 0;

  return (
    <Card className="p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {curriculum.title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {curriculum.description}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-2xl font-bold text-brand-primary">{progress.percent}%</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {progress.completed} of {progress.total} lessons
          </p>
        </div>
      </div>
      <ProgressBar value={progress.percent} max={100} className="mt-4" />
      {remaining > 0 && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
          ~{formatMinutes(remaining)} remaining
        </p>
      )}
    </Card>
  );
}
