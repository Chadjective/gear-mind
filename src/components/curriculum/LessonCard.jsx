import { useNavigate } from 'react-router-dom';
import { Lock, CheckCircle, Circle, Clock } from 'lucide-react';
import { useProgressStore } from '../../stores/progressStore';
import { formatMinutes } from '../../utils/helpers';

export function LessonCard({ lesson, deviceId, isLocked, allLessons }) {
  const navigate = useNavigate();
  const { getLessonStatus } = useProgressStore();
  const status = getLessonStatus(deviceId, lesson.id);

  const handleClick = () => {
    if (isLocked) return;
    navigate(`/device/${deviceId}/lesson/${lesson.id}`);
  };

  const statusIcon = {
    completed: <CheckCircle className="w-5 h-5 text-green-500" />,
    in_progress: <Circle className="w-5 h-5 text-blue-500" />,
    not_started: <Circle className="w-5 h-5 text-gray-300 dark:text-gray-600" />
  };

  const prerequisiteNames = lesson.prerequisites
    .map(id => allLessons.find(l => l.id === id)?.title)
    .filter(Boolean);

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 border-b border-gray-100 dark:border-gray-700 last:border-b-0 ${
        isLocked
          ? 'opacity-50 cursor-not-allowed'
          : 'hover:bg-gray-50 dark:hover:bg-gray-750 cursor-pointer'
      }`}
      onClick={handleClick}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      role={isLocked ? undefined : 'link'}
      tabIndex={isLocked ? -1 : 0}
      aria-label={`${lesson.title}${isLocked ? ' (locked)' : ''}, ${formatMinutes(lesson.estimatedTime)}, ${status}`}
    >
      {isLocked ? (
        <Lock className="w-5 h-5 text-gray-400 shrink-0" />
      ) : (
        statusIcon[status]
      )}

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
          {lesson.title}
        </p>
        {isLocked && prerequisiteNames.length > 0 && (
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            Complete: {prerequisiteNames.join(', ')}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 shrink-0">
        <Clock className="w-3.5 h-3.5" />
        {lesson.estimatedTime}m
      </div>
    </div>
  );
}
