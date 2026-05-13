import { Check, Loader2 } from 'lucide-react';
import { Card } from '../common/Card';
import { ProgressBar } from '../common/ProgressBar';

const steps = [
  { key: 'reading', label: 'Reading your manual...' },
  { key: 'extracting', label: 'Understanding the content...' },
  { key: 'generating', label: 'Building your curriculum...' }
];

export function ProcessingSteps({ isUploading, uploadProgress, genStatus, statusMessage }) {
  const currentStep = isUploading ? 'reading' : genStatus;

  const getStepState = (stepKey) => {
    const order = steps.map(s => s.key);
    const currentIndex = order.indexOf(currentStep);
    const stepIndex = order.indexOf(stepKey);

    if (stepIndex < currentIndex) return 'done';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
  };

  return (
    <Card className="p-6 my-6">
      <div className="space-y-4">
        {steps.map(step => {
          const state = getStepState(step.key);
          return (
            <div key={step.key} className="flex items-center gap-3">
              {state === 'done' && (
                <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
              )}
              {state === 'active' && (
                <Loader2 className="w-6 h-6 text-brand-primary animate-spin" />
              )}
              {state === 'pending' && (
                <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700" />
              )}
              <span className={`text-sm ${
                state === 'active'
                  ? 'text-gray-900 dark:text-gray-100 font-medium'
                  : state === 'done'
                    ? 'text-gray-500 dark:text-gray-400'
                    : 'text-gray-400 dark:text-gray-500'
              }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
      {isUploading && (
        <div className="mt-4">
          <ProgressBar value={uploadProgress} max={100} />
        </div>
      )}
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center">
        Good things take a moment.
      </p>
    </Card>
  );
}
