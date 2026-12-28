import { classNames } from '../../utils/helpers';

const variants = {
  primary: 'bg-brand-primary/10 text-brand-primary dark:bg-brand-secondary/20 dark:text-brand-secondary',
  secondary: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  success: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  warning: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  danger: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
};

export function Badge({ variant = 'secondary', children, className }) {
  return (
    <span className={classNames(
      'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono uppercase tracking-wider',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}
