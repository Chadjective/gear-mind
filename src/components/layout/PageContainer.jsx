import { classNames } from '../../utils/helpers';

export function PageContainer({ children, className }) {
  return (
    <main
      id="main-content"
      className={classNames('max-w-5xl mx-auto px-4 py-6 flex-1 w-full', className)}
    >
      {children}
    </main>
  );
}
