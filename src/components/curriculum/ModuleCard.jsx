import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Card } from '../common/Card';
import { LessonCard } from './LessonCard';
import { useProgressStore } from '../../stores/progressStore';
import { formatMinutes } from '../../utils/helpers';

export function ModuleCard({ module, deviceId, allModules }) {
  const [isOpen, setIsOpen] = useState(true);
  const { getLessonStatus } = useProgressStore();

  const completedCount = module.lessons.filter(
    l => getLessonStatus(deviceId, l.id) === 'completed'
  ).length;

  const allLessons = allModules.flatMap(m => m.lessons);

  return (
    <Card className="overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-750 cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          {isOpen
            ? <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
            : <ChevronRight className="w-5 h-5 text-gray-400 shrink-0" />
          }
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              {module.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              {module.lessons.length} lessons &middot; {formatMinutes(module.estimatedTime)}
              {completedCount > 0 && ` &middot; ${completedCount}/${module.lessons.length} done`}
            </p>
          </div>
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-gray-200 dark:border-gray-700">
          {module.lessons.map(lesson => {
            const isLocked = lesson.prerequisites.some(preReqId => {
              return getLessonStatus(deviceId, preReqId) !== 'completed';
            });
            return (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                deviceId={deviceId}
                isLocked={isLocked}
                allLessons={allLessons}
              />
            );
          })}
        </div>
      )}
    </Card>
  );
}
