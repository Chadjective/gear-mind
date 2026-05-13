import { useNavigate } from 'react-router-dom';
import { Card } from '../common/Card';
import { ProgressBar } from '../common/ProgressBar';
import { Badge } from '../common/Badge';
import { Music } from 'lucide-react';
import { DEVICE_TYPE_LABELS } from '../../utils/constants';

export function DeviceCard({ device, progressPercent = 0 }) {
  const navigate = useNavigate();

  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => navigate(`/device/${device.id}`)}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/device/${device.id}`)}
      aria-label={`${device.name}, ${DEVICE_TYPE_LABELS[device.type]}, ${progressPercent}% complete`}
    >
      <div className="h-36 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
        {device.photo ? (
          <img src={device.photo} alt={device.name} className="w-full h-full object-cover" />
        ) : (
          <Music className="w-12 h-12 text-gray-300 dark:text-gray-600" aria-hidden="true" />
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 truncate">
          {device.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="secondary">{DEVICE_TYPE_LABELS[device.type]}</Badge>
          {device.manufacturer && (
            <span className="text-sm text-gray-500 dark:text-gray-400">{device.manufacturer}</span>
          )}
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600 dark:text-gray-400">Progress</span>
            <span className="font-medium text-gray-900 dark:text-gray-100">{progressPercent}%</span>
          </div>
          <ProgressBar value={progressPercent} max={100} />
        </div>
      </div>
    </Card>
  );
}
