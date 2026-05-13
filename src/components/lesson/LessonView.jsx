import { useState } from 'react';
import { LessonHeader } from './LessonHeader';
import { LessonSection } from './LessonSection';
import { StepList } from './StepList';
import { ExerciseBlock } from './ExerciseBlock';
import { SelfCheck } from './SelfCheck';
import { CompleteButton } from './CompleteButton';
import { Celebration } from './Celebration';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { formatLessonContent } from '../../utils/formatters';

export function LessonView({ lesson, content, isLoading, status, onComplete }) {
  const [showCelebration, setShowCelebration] = useState(false);
  const [answers, setAnswers] = useState({});

  const handleComplete = () => {
    onComplete(answers);
    setShowCelebration(true);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <LoadingSpinner size="lg" />
        <p className="mt-4 text-gray-600 dark:text-gray-400">Preparing your lesson...</p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-500">Good things take a moment.</p>
      </div>
    );
  }

  if (showCelebration) {
    return <Celebration lessonTitle={lesson.title} />;
  }

  if (!content) {
    return (
      <div className="text-center py-16 text-gray-500 dark:text-gray-400">
        No content available for this lesson.
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto">
      <LessonHeader
        title={lesson.title}
        estimatedTime={lesson.estimatedTime}
        objectives={lesson.objectives}
        status={status}
      />

      <LessonSection title="Understanding the Concept" defaultOpen={true}>
        <div
          className="prose dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: formatLessonContent(content.conceptExplanation) }}
        />
      </LessonSection>

      <LessonSection title="Step by Step" defaultOpen={true}>
        <StepList steps={content.steps} />
      </LessonSection>

      {content.exercise && (
        <LessonSection title="Try It Yourself" defaultOpen={true}>
          <ExerciseBlock exercise={content.exercise} />
        </LessonSection>
      )}

      {content.selfCheckQuestions?.length > 0 && (
        <LessonSection title="Quick Check (Optional)" defaultOpen={false}>
          <SelfCheck
            questions={content.selfCheckQuestions}
            answers={answers}
            onAnswer={(id, value) => setAnswers(prev => ({ ...prev, [id]: value }))}
          />
        </LessonSection>
      )}

      {status !== 'completed' && (
        <div className="mt-8 flex justify-center">
          <CompleteButton onClick={handleComplete} />
        </div>
      )}

      {content.nextSteps && (
        <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Up next:</strong> {content.nextSteps}
          </p>
        </div>
      )}
    </article>
  );
}
