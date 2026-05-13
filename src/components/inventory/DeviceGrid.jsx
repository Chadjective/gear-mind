import { DeviceCard } from './DeviceCard';

export function DeviceGrid({ devices, curricula, getProgress }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {devices.map(device => {
        const curriculum = curricula[device.id] || null;
        const progress = getProgress(device.id, curriculum);
        return (
          <DeviceCard
            key={device.id}
            device={device}
            progressPercent={progress.percent}
          />
        );
      })}
    </div>
  );
}
