import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2 } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { ManualUpload } from '../components/manual/ManualUpload';
import { ManualStatus } from '../components/manual/ManualStatus';
import { ProcessingSteps } from '../components/manual/ProcessingSteps';
import { CurriculumView } from '../components/curriculum/CurriculumView';
import { ProgressSummary } from '../components/curriculum/ProgressSummary';
import { DeviceForm } from '../components/inventory/DeviceForm';
import { useDeviceStore } from '../stores/deviceStore';
import { useCurriculumStore } from '../stores/curriculumStore';
import { useProgressStore } from '../stores/progressStore';
import { useSettingsStore } from '../stores/settingsStore';
import { useManual } from '../hooks/useManual';
import { useCurriculum } from '../hooks/useCurriculum';
import { toast } from '../components/common/Toast';
import { DEVICE_TYPE_LABELS } from '../utils/constants';
import { Badge } from '../components/common/Badge';

export function DevicePage() {
  const { deviceId } = useParams();
  const navigate = useNavigate();
  const { devices, fetchDevices, updateDevice, deleteDevice } = useDeviceStore();
  const { fetchProgressForDevice, getDeviceProgress } = useProgressStore();
  const { curricula, fetchCurriculumForDevice } = useCurriculumStore();
  const apiKey = useSettingsStore(s => s.apiKey);

  const device = devices.find(d => d.id === deviceId);
  const curriculum = curricula[deviceId] || null;

  const { manual, loadManual, uploadManual, isUploading, uploadProgress } = useManual(deviceId);
  const { status: genStatus, statusMessage, generateCurriculum, loadCurriculum } = useCurriculum(deviceId);

  const [showEdit, setShowEdit] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    fetchDevices();
  }, [fetchDevices]);

  useEffect(() => {
    if (deviceId) {
      loadManual();
      loadCurriculum();
      fetchCurriculumForDevice(deviceId);
      fetchProgressForDevice(deviceId);
    }
  }, [deviceId, loadManual, loadCurriculum, fetchCurriculumForDevice, fetchProgressForDevice]);

  const runGeneration = async (source) => {
    try {
      await generateCurriculum(source, device);
      await fetchCurriculumForDevice(deviceId);
      toast.success('Curriculum generated!');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleManualUpload = async (file) => {
    if (!apiKey) {
      toast.error('Add your Anthropic API key in Settings first.');
      return;
    }
    let uploadedManual;
    try {
      uploadedManual = await uploadManual(file);
    } catch (err) {
      toast.error(err.message);
      return;
    }
    await runGeneration(uploadedManual);
  };

  const handleEdit = async (data) => {
    try {
      await updateDevice(deviceId, data);
      toast.success('Device updated!');
      setShowEdit(false);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteDevice(deviceId);
      toast.success('Device removed.');
      navigate('/inventory');
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (!device) {
    return <LoadingSpinner message="Loading device..." />;
  }

  const progress = getDeviceProgress(deviceId, curriculum);

  return (
    <div className="animate-fade-in">
      <button
        onClick={() => navigate('/inventory')}
        className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 mb-4 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to My Gear
      </button>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {device.name}
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <Badge>{DEVICE_TYPE_LABELS[device.type] || device.type}</Badge>
            {device.manufacturer && (
              <span className="text-sm text-gray-500 dark:text-gray-400">{device.manufacturer}</span>
            )}
          </div>
          {device.notes && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{device.notes}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setShowEdit(true)}>
            <Edit2 className="w-4 h-4 mr-1" /> Edit
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setShowDeleteConfirm(true)}>
            <Trash2 className="w-4 h-4 mr-1" /> Remove
          </Button>
        </div>
      </div>

      {!manual && !curriculum && genStatus !== 'generating' && (
        <section aria-label="Upload manual">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Upload Manual
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Upload a PDF manual to unlock your device's full potential.
            </p>
            {!apiKey && (
              <p className="text-sm text-amber-600 dark:text-amber-400 mb-4">
                You'll need an Anthropic API key to generate lessons.{' '}
                <button onClick={() => navigate('/settings')} className="underline cursor-pointer">
                  Add one in Settings
                </button>.
              </p>
            )}
            <ManualUpload onUpload={handleManualUpload} disabled={isUploading || !apiKey} />
          </Card>
        </section>
      )}

      {(isUploading || (genStatus !== 'idle' && genStatus !== 'complete' && genStatus !== 'error')) && (
        <ProcessingSteps
          isUploading={isUploading}
          uploadProgress={uploadProgress}
          genStatus={genStatus}
          statusMessage={statusMessage}
        />
      )}

      {manual && !curriculum && !isUploading && (genStatus === 'idle' || genStatus === 'error') && (
        <div className="space-y-3">
          <ManualStatus manual={manual} />
          <Button onClick={() => runGeneration(manual)} disabled={!apiKey}>
            Build curriculum
          </Button>
          {!apiKey && (
            <p className="text-sm text-amber-600 dark:text-amber-400">Add your Anthropic API key in Settings first.</p>
          )}
        </div>
      )}

      {curriculum && (
        <>
          <ProgressSummary progress={progress} curriculum={curriculum} />
          <CurriculumView
            curriculum={curriculum}
            deviceId={deviceId}
          />
        </>
      )}

      <Modal isOpen={showEdit} onClose={() => setShowEdit(false)} title="Edit Device">
        <DeviceForm
          initialData={device}
          onSubmit={handleEdit}
          onCancel={() => setShowEdit(false)}
          submitLabel="Save Changes"
        />
      </Modal>

      <Modal isOpen={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} title="Remove Device">
        <p className="text-gray-600 dark:text-gray-400 mb-2">
          Are you sure you want to remove <strong>{device.name}</strong>?
        </p>
        <p className="text-sm text-amber-600 dark:text-amber-400 mb-6">
          This will also delete the manual, curriculum, and all progress data.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setShowDeleteConfirm(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Remove Device</Button>
        </div>
      </Modal>
    </div>
  );
}
