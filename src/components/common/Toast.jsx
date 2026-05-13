import { useEffect, useState, useCallback } from 'react';
import { CheckCircle, AlertCircle, X, Undo2 } from 'lucide-react';
import { classNames } from '../../utils/helpers';

let toastId = 0;
let listeners = [];

function notify(toast) {
  const id = ++toastId;
  const entry = { id, ...toast };
  listeners.forEach(fn => fn(entry));
  return id;
}

export const toast = {
  success: (message, options = {}) => notify({ type: 'success', message, ...options }),
  error: (message, options = {}) => notify({ type: 'error', message, ...options }),
  info: (message, options = {}) => notify({ type: 'info', message, ...options })
};

export function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handler = (entry) => {
      setToasts(prev => [...prev, entry]);
    };
    listeners.push(handler);
    return () => {
      listeners = listeners.filter(fn => fn !== handler);
    };
  }, []);

  const dismiss = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm"
      role="region"
      aria-label="Notifications"
    >
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast: t, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, t.duration || 5000);
    return () => clearTimeout(timer);
  }, [onDismiss, t.duration]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    info: <AlertCircle className="w-5 h-5 text-blue-500" />
  };

  return (
    <div
      className={classNames(
        'flex items-start gap-3 p-4 rounded-lg shadow-lg animate-slide-up',
        'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
      )}
      role="alert"
    >
      {icons[t.type]}
      <div className="flex-1">
        <p className="text-sm text-gray-900 dark:text-gray-100">{t.message}</p>
      </div>
      {t.onUndo && (
        <button
          onClick={() => { t.onUndo(); onDismiss(); }}
          className="text-sm font-medium text-brand-primary hover:text-brand-primary/80 flex items-center gap-1 cursor-pointer"
        >
          <Undo2 className="w-4 h-4" /> Undo
        </button>
      )}
      <button
        onClick={onDismiss}
        className="p-0.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
