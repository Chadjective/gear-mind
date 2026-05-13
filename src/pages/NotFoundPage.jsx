import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';

export function NotFoundPage() {
  return (
    <EmptyState
      icon={Home}
      title="Page not found"
      description="The page you're looking for doesn't exist. Let's get you back on track."
      action={{ label: 'Go Home', onClick: () => window.location.href = '/' }}
    />
  );
}
