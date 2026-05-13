import { Target } from 'lucide-react';

export function ExerciseBlock({ exercise }) {
  if (!exercise) return null;

  return (
    <div className="bg-brand-primary/5 dark:bg-brand-primary/10 rounded-lg p-5 border border-brand-primary/20">
      <div className="flex items-center gap-2 mb-3">
        <Target className="w-5 h-5 text-brand-primary" />
        <h3 className="font-semibold text-gray-900 dark:text-gray-100">{exercise.title}</h3>
      </div>
      <p className="text-gray-700 dark:text-gray-300 mb-3">{exercise.description}</p>
      <div className="text-sm text-gray-600 dark:text-gray-400 border-t border-brand-primary/20 pt-3 mt-3">
        <strong>Success looks like:</strong> {exercise.successCriteria}
      </div>
    </div>
  );
}
