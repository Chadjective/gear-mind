import { formatLessonContent } from '../../utils/formatters';
import { Lightbulb } from 'lucide-react';

export function StepList({ steps }) {
  if (!steps?.length) return null;

  return (
    <ol className="space-y-4">
      {steps.map(step => (
        <li key={step.order} className="flex gap-3">
          <span className="shrink-0 w-7 h-7 rounded-md bg-key text-key-text border border-key-edge text-sm font-mono flex items-center justify-center">
            {step.order}
          </span>
          <div className="flex-1 pt-0.5">
            <div
              className="text-gray-900 dark:text-gray-100"
              dangerouslySetInnerHTML={{ __html: formatLessonContent(step.instruction) }}
            />
            {step.tip && (
              <div className="flex items-start gap-2 mt-2 text-sm text-gray-600 dark:text-gray-400 bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3">
                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{step.tip}</span>
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
