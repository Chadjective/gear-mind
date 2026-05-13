import { Clock, CheckCircle } from 'lucide-react';
import { Badge } from '../common/Badge';

export function LessonHeader({ title, estimatedTime, objectives, status }) {
  return (
    <header className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        {status === 'completed' && (
          <Badge variant="success">
            <CheckCircle className="w-3.5 h-3.5 mr-1" /> Completed
          </Badge>
        )}
        <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
          <Clock className="w-4 h-4" /> About {estimatedTime} minutes
        </span>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        {title}
      </h1>

      {objectives?.length > 0 && (
        <div className="bg-brand-primary/5 dark:bg-brand-primary/10 rounded-lg p-4">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            What you'll learn
          </h2>
          <ul className="space-y-1">
            {objectives.map((obj, i) => (
              <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                <span className="text-brand-primary mt-0.5">&#10003;</span>
                {obj}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
