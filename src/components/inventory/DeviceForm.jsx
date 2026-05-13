import { useState } from 'react';
import { Button } from '../common/Button';
import { DEVICE_TYPES } from '../../utils/constants';
import { validateDeviceName } from '../../utils/validators';

export function DeviceForm({ initialData, onSubmit, onCancel, submitLabel = 'Add Device' }) {
  const [name, setName] = useState(initialData?.name || '');
  const [type, setType] = useState(initialData?.type || 'synthesizer');
  const [manufacturer, setManufacturer] = useState(initialData?.manufacturer || '');
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nameError = validateDeviceName(name);
    if (nameError) {
      setError(nameError);
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        name: name.trim(),
        type,
        manufacturer: manufacturer.trim() || null,
        notes: notes.trim() || null,
        photo: initialData?.photo || null,
        manualId: initialData?.manualId || null,
        curriculumId: initialData?.curriculumId || null
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="device-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Device Name <span className="text-red-500">*</span>
        </label>
        <input
          id="device-name"
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setError(null); }}
          placeholder="e.g. Hydrasynth Deluxe"
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2"
          required
          autoFocus
        />
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 mt-1" role="alert">{error}</p>
        )}
      </div>

      <div>
        <label htmlFor="device-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Device Type
        </label>
        <select
          id="device-type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2"
        >
          {DEVICE_TYPES.map(t => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="device-manufacturer" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Manufacturer
        </label>
        <input
          id="device-manufacturer"
          type="text"
          value={manufacturer}
          onChange={(e) => setManufacturer(e.target.value)}
          placeholder="e.g. ASM"
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="device-notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Notes
        </label>
        <textarea
          id="device-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Firmware version, special mods, etc."
          rows={3}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2 resize-y"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={isSubmitting}>{submitLabel}</Button>
      </div>
    </form>
  );
}
