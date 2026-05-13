import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, SortAsc } from 'lucide-react';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { DeviceGrid } from '../components/inventory/DeviceGrid';
import { DeviceForm } from '../components/inventory/DeviceForm';
import { Modal } from '../components/common/Modal';
import { useDeviceStore } from '../stores/deviceStore';
import { useCurriculumStore } from '../stores/curriculumStore';
import { useProgressStore } from '../stores/progressStore';
import { toast } from '../components/common/Toast';

export function InventoryPage() {
  const { devices, isLoading, fetchDevices, addDevice } = useDeviceStore();
  const { curricula, fetchCurriculumForDevice } = useCurriculumStore();
  const { getDeviceProgress, fetchProgressForDevice } = useProgressStore();
  const [showForm, setShowForm] = useState(false);
  const [sortBy, setSortBy] = useState('createdAt');
  const navigate = useNavigate();

  useEffect(() => {
    fetchDevices();
  }, [fetchDevices]);

  useEffect(() => {
    devices.forEach(d => {
      if (d.curriculumId) {
        fetchCurriculumForDevice(d.id);
        fetchProgressForDevice(d.id);
      }
    });
  }, [devices, fetchCurriculumForDevice, fetchProgressForDevice]);

  const sortedDevices = [...devices].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'type') return a.type.localeCompare(b.type);
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const handleAdd = async (data) => {
    try {
      const id = await addDevice(data);
      toast.success('Device added!');
      setShowForm(false);
      navigate(`/device/${id}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (isLoading && devices.length === 0) {
    return <LoadingSpinner message="Loading your gear..." />;
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          My Gear
        </h1>
        <div className="flex items-center gap-2">
          {devices.length > 1 && (
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1.5"
              aria-label="Sort devices by"
            >
              <option value="createdAt">Date added</option>
              <option value="name">Name</option>
              <option value="type">Type</option>
            </select>
          )}
          <Button onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4 mr-1" /> Add Device
          </Button>
        </div>
      </div>

      {devices.length === 0 ? (
        <EmptyState
          icon={Plus}
          title="Your gear collection starts here"
          description="Add your first device to begin learning."
          action={{ label: 'Add Device', onClick: () => setShowForm(true) }}
        />
      ) : (
        <DeviceGrid
          devices={sortedDevices}
          curricula={curricula}
          getProgress={getDeviceProgress}
        />
      )}

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Add Device">
        <DeviceForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />
      </Modal>
    </div>
  );
}
