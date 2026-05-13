import { classNames } from '../../utils/helpers';

export function Card({ children, className, ...props }) {
  return (
    <div
      className={classNames(
        'bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
