import { PartyPopper } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../common/Button';

export function Celebration({ lessonTitle }) {
  const { deviceId } = useParams();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-celebrate">
      <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-6">
        <PartyPopper className="w-10 h-10 text-green-600 dark:text-green-400" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
        Nice work!
      </h2>
      <p className="text-gray-600 dark:text-gray-400 max-w-sm mb-2">
        You just completed <strong>{lessonTitle}</strong>.
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
        That's real progress. Keep going!
      </p>
      <Button onClick={() => navigate(`/device/${deviceId}`)}>
        Back to Curriculum
      </Button>
    </div>
  );
}
