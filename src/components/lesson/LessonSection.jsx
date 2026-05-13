import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

export function LessonSection({ title, defaultOpen = true, children }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <section className="mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 w-full text-left py-2 cursor-pointer"
        aria-expanded={isOpen}
      >
        {isOpen
          ? <ChevronDown className="w-4 h-4 text-gray-400" />
          : <ChevronRight className="w-4 h-4 text-gray-400" />
        }
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
      </button>
      {isOpen && <div className="mt-3 pl-6">{children}</div>}
    </section>
  );
}
