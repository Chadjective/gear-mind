import { useState, useCallback } from 'react';
import { extractTextFromPdf } from '../services/pdf';
import * as db from '../services/db';
import { MAX_FILE_SIZE } from '../utils/constants';

export function useManual(deviceId) {
  const [manual, setManual] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);

  const loadManual = useCallback(async () => {
    try {
      const existing = await db.getManualByDevice(deviceId);
      setManual(existing);
    } catch (err) {
      setError(err.message);
    }
  }, [deviceId]);

  const uploadManual = useCallback(async (file) => {
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      throw new Error('Please upload a PDF file');
    }
    if (file.size > MAX_FILE_SIZE) {
      throw new Error('File size must be under 50MB');
    }

    setIsUploading(true);
    setUploadProgress(0);
    setError(null);

    try {
      const { text, pageCount } = await extractTextFromPdf(file, (progress) => {
        setUploadProgress(10 + Math.round(progress * 0.8));
      });

      setUploadProgress(90);

      const manualId = await db.addManual({
        deviceId,
        filename: file.name,
        fileSize: file.size,
        pageCount,
        pdfBlob: file,
        extractedText: text,
        processedAt: null
      });

      await db.updateDevice(deviceId, { manualId });
      setUploadProgress(100);

      const savedManual = await db.getManual(manualId);
      setManual(savedManual);
      return savedManual;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsUploading(false);
    }
  }, [deviceId]);

  const deleteManual = useCallback(async () => {
    if (!manual) return;
    try {
      await db.deleteManual(manual.id);
      await db.updateDevice(deviceId, { manualId: null });
      setManual(null);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [deviceId, manual]);

  return { manual, isUploading, uploadProgress, error, loadManual, uploadManual, deleteManual };
}
