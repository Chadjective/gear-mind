export function SelfCheck({ questions, answers, onAnswer }) {
  if (!questions?.length) return null;

  return (
    <div className="space-y-4">
      {questions.map(q => (
        <div key={q.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="font-medium text-gray-900 dark:text-gray-100 mb-3">{q.question}</p>

          {q.type === 'yes_no' && (
            <div className="flex gap-2">
              {['yes', 'no'].map(opt => (
                <button
                  key={opt}
                  onClick={() => onAnswer(q.id, opt)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                    answers[q.id] === opt
                      ? 'bg-brand-primary text-white border-brand-primary'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-brand-primary'
                  }`}
                >
                  {opt === 'yes' ? 'Yes' : 'No'}
                </button>
              ))}
            </div>
          )}

          {q.type === 'multiple_choice' && q.options && (
            <div className="space-y-2">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => onAnswer(q.id, i)}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm border transition-colors cursor-pointer ${
                    answers[q.id] === i
                      ? 'bg-brand-primary text-white border-brand-primary'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-brand-primary'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
