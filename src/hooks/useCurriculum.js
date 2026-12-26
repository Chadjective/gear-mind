import { useState, useCallback } from 'react';
import { generateCurriculumOutline } from '../services/claude';
import * as db from '../services/db';
import { useSettingsStore } from '../stores/settingsStore';

export function useCurriculum(deviceId) {
  const [curriculum, setCurriculum] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  const loadCurriculum = useCallback(async () => {
    setIsLoading(true);
    try {
      const existing = await db.getCurriculumByDevice(deviceId);
      setCurriculum(existing);
      if (existing) setStatus('complete');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  }, [deviceId]);

  // Works from the stored manual, so a failed run can be retried without re-uploading.
  const generateCurriculum = useCallback(async (manual, device) => {
    const apiKey = useSettingsStore.getState().apiKey;
    if (!apiKey) throw new Error('API key not configured. Add it in Settings.');

    setIsLoading(true);
    setError(null);

    try {
      setStatus('generating');
      const curriculumData = await generateCurriculumOutline(manual.extractedText, device.name, device.type, apiKey);

      const curriculumId = await db.addCurriculum({
        ...curriculumData,
        deviceId,
        manualId: manual.id
      });

      await db.updateDevice(deviceId, { curriculumId });
      await db.updateManual(manual.id, { processedAt: new Date().toISOString() });

      const saved = await db.getCurriculum(curriculumId);
      setCurriculum(saved);
      setStatus('complete');
      return saved;
    } catch (err) {
      setError(err.message);
      setStatus('error');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [deviceId]);

  const statusMessages = {
    idle: '',
    reading: 'Reading your manual...',
    extracting: 'Understanding the content...',
    generating: 'Building your curriculum...',
    complete: 'Curriculum ready!',
    error: `Error: ${error}`
  };

  return {
    curriculum, isLoading, status,
    statusMessage: statusMessages[status],
    error, loadCurriculum, generateCurriculum
  };
}
