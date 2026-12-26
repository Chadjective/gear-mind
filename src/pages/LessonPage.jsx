import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LessonView } from '../components/lesson/LessonView';
import { HelpChat } from '../components/lesson/HelpChat';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { useLesson } from '../hooks/useLesson';
import { useProgressStore } from '../stores/progressStore';
import { toast } from '../components/common/Toast';

export function LessonPage() {
  const { deviceId, lessonId } = useParams();
  const navigate = useNavigate();
  const { lesson, content, isLoading, error } = useLesson(deviceId, lessonId);
  const { getLessonStatus, markStarted, markCompleted } = useProgressStore();

  const status = getLessonStatus(deviceId, lessonId);

  useEffect(() => {
    if (lesson && status === 'not_started') {
      markStarted(deviceId, lessonId);
    }
  }, [lesson, status, deviceId, lessonId, markStarted]);

  const handleComplete = async (answers) => {
    try {
      await markCompleted(deviceId, lessonId, answers);
      toast.success('Nice work! Lesson complete.');
    } catch (err) {
      toast.error('Failed to save progress.');
    }
  };

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
        <button
          onClick={() => navigate(`/device/${deviceId}`)}
          className="text-brand-primary hover:underline cursor-pointer"
        >
          Back to device
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <button
        onClick={() => navigate(`/device/${deviceId}`)}
        className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to curriculum
      </button>

      {isLoading || !lesson || lesson.id !== lessonId ? (
        <div className="py-16">
          <LoadingSpinner size="lg" message="Preparing your lesson... good things take a moment." />
        </div>
      ) : (
        <>
          <LessonView
            lesson={lesson}
            content={content}
            isLoading={false}
            status={status}
            onComplete={handleComplete}
          />
          {content && <HelpChat key={`${deviceId}/${lessonId}`} deviceId={deviceId} lesson={lesson} content={content} />}
        </>
      )}
    </div>
  );
}
