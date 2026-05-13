import { useNavigate } from 'react-router-dom';
import { CheckCircle, Circle, Clock } from 'lucide-react';
import { useProgressStore } from '../../stores/progressStore';
import { formatMinutes } from '../../utils/helpers';

export function LessonCard({ lesson, deviceId }) {
  const navigate = useNavigate();
  const { getLessonStatus } = useProgressStore();
  const status = getLessonStatus(deviceId, lesson.id);

  const handleClick = () => {
    navigate(`/device/${deviceId}/lesson/${lesson.id}`);
  };

  const statusIcon = {
    completed: <CheckCircle className="w-5 h-5 text-green-500" />,
    in_progress: <Circle className="w-5 h-5 text-blue-500" />,
    not_started: <Circle className="w-5 h-5 text-gray-300 dark:text-gray-600" />
  };

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-750 cursor-pointer"
      onClick={handleClick}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      role="link"
      tabIndex={0}
      aria-label={`${lesson.title}, ${formatMinutes(lesson.estimatedTime)}, ${status}`}
    >
      {statusIcon[status]}

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
          {lesson.title}
        </p>
      </div>

      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 shrink-0">
        <Clock className="w-3.5 h-3.5" />
        {lesson.estimatedTime}m
      </div>
    </div>
  );
}
