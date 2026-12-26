import { useState, useCallback, useEffect } from 'react';
import { generateLessonContent } from '../services/claude';
import * as db from '../services/db';
import { useSettingsStore } from '../stores/settingsStore';
import { getDemoLesson } from '../data/demo-lessons';

export function useLesson(deviceId, lessonId) {
  const [lesson, setLesson] = useState(null);
  const [content, setContent] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadLesson = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const curriculum = await db.getCurriculumByDevice(deviceId);
      if (!curriculum) throw new Error('No curriculum found for this device');

      let foundLesson = null;
      let moduleInfo = null;
      let previousLessons = [];
      let nextLesson = null;

      for (const module of curriculum.modules) {
        for (let i = 0; i < module.lessons.length; i++) {
          const l = module.lessons[i];
          if (l.id === lessonId) {
            foundLesson = l;
            moduleInfo = module;
            nextLesson = module.lessons[i + 1] || null;
            break;
          }
          previousLessons.push(l);
        }
        if (foundLesson) break;
      }

      if (!foundLesson) throw new Error('Lesson not found');

      setLesson(foundLesson);

      // Demo lessons come before the saved copy so corrections reach returning visitors.
      const demo = getDemoLesson(curriculum.id, lessonId);
      const ready = demo || foundLesson.content;
      if (ready) {
        if (demo) await db.updateLessonContent(curriculum.id, lessonId, demo);
        setContent(ready);
        setIsLoading(false);
        return;
      }

      const apiKey = useSettingsStore.getState().apiKey;
      if (!apiKey) throw new Error('API key not configured. Add it in Settings.');

      const manual = await db.getManual(curriculum.manualId);
      if (!manual) throw new Error('Manual not found');

      const device = await db.getDevice(deviceId);
      const contextLessons = previousLessons.slice(-3);

      const generatedContent = await generateLessonContent(
        manual.extractedText,
        foundLesson,
        device.name,
        { moduleName: moduleInfo.title, previousLessons: contextLessons, nextLesson },
        apiKey
      );

      await db.updateLessonContent(curriculum.id, lessonId, generatedContent);
      setContent(generatedContent);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [deviceId, lessonId]);

  useEffect(() => {
    if (deviceId && lessonId) loadLesson();
  }, [deviceId, lessonId, loadLesson]);

  return { lesson, content, isLoading, error, reload: loadLesson };
}
