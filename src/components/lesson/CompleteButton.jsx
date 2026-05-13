import { CheckCircle } from 'lucide-react';
import { Button } from '../common/Button';

export function CompleteButton({ onClick }) {
  return (
    <Button size="lg" onClick={onClick}>
      <CheckCircle className="w-5 h-5 mr-2" />
      Mark as Complete
    </Button>
  );
}
