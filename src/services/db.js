import Dexie from 'dexie';

export const db = new Dexie('gearmind');

db.version(1).stores({
  devices: 'id, name, type, createdAt, updatedAt',
  manuals: 'id, deviceId',
  curricula: 'id, deviceId, manualId',
  progress: 'id, deviceId, lessonId, status',
  settings: 'key'
});

// ============ DEVICES ============

export async function getAllDevices() {
  return await db.devices.orderBy('createdAt').reverse().toArray();
}

export async function getDevice(id) {
  return await db.devices.get(id);
}

export async function addDevice(device) {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  await db.devices.add({
    ...device,
    id,
    createdAt: now,
    updatedAt: now
  });
  return id;
}

export async function updateDevice(id, updates) {
  await db.devices.update(id, {
    ...updates,
    updatedAt: new Date().toISOString()
  });
}

export async function deleteDevice(id) {
  await db.transaction('rw', [db.devices, db.manuals, db.curricula, db.progress], async () => {
    const device = await db.devices.get(id);
    if (device?.manualId) {
      await db.manuals.delete(device.manualId);
    }
    if (device?.curriculumId) {
      await db.curricula.delete(device.curriculumId);
    }
    await db.progress.where('deviceId').equals(id).delete();
    await db.devices.delete(id);
  });
}

// ============ MANUALS ============

export async function getManual(id) {
  return await db.manuals.get(id);
}

export async function getManualByDevice(deviceId) {
  return await db.manuals.where('deviceId').equals(deviceId).first();
}

export async function addManual(manual) {
  const id = crypto.randomUUID();
  await db.manuals.add({
    ...manual,
    id,
    createdAt: new Date().toISOString()
  });
  return id;
}

export async function updateManual(id, updates) {
  await db.manuals.update(id, updates);
}

export async function deleteManual(id) {
  await db.manuals.delete(id);
}

// ============ CURRICULA ============

export async function getCurriculum(id) {
  return await db.curricula.get(id);
}

export async function getCurriculumByDevice(deviceId) {
  return await db.curricula.where('deviceId').equals(deviceId).first();
}

export async function addCurriculum(curriculum) {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  await db.curricula.add({
    ...curriculum,
    id,
    createdAt: now,
    updatedAt: now
  });
  return id;
}

export async function updateCurriculum(id, updates) {
  await db.curricula.update(id, {
    ...updates,
    updatedAt: new Date().toISOString()
  });
}

export async function updateLessonContent(curriculumId, lessonId, content) {
  const curriculum = await db.curricula.get(curriculumId);
  if (!curriculum) return;

  const updatedModules = curriculum.modules.map(module => ({
    ...module,
    lessons: module.lessons.map(lesson =>
      lesson.id === lessonId
        ? { ...lesson, content, generatedAt: new Date().toISOString() }
        : lesson
    )
  }));

  await db.curricula.update(curriculumId, {
    modules: updatedModules,
    updatedAt: new Date().toISOString()
  });
}

// ============ PROGRESS ============

export async function getProgressByDevice(deviceId) {
  return await db.progress.where('deviceId').equals(deviceId).toArray();
}

export async function upsertProgress(deviceId, lessonId, updates) {
  const existing = await db.progress
    .where({ deviceId, lessonId })
    .first();

  if (existing) {
    await db.progress.update(existing.id, updates);
  } else {
    await db.progress.add({
      id: crypto.randomUUID(),
      deviceId,
      lessonId,
      status: 'not_started',
      startedAt: null,
      completedAt: null,
      selfCheckAnswers: null,
      ...updates
    });
  }
}

export async function markLessonStarted(deviceId, lessonId) {
  await upsertProgress(deviceId, lessonId, {
    status: 'in_progress',
    startedAt: new Date().toISOString()
  });
}

export async function markLessonCompleted(deviceId, lessonId, answers = null) {
  await upsertProgress(deviceId, lessonId, {
    status: 'completed',
    completedAt: new Date().toISOString(),
    selfCheckAnswers: answers
  });
}

// ============ SETTINGS ============

export async function getSetting(key) {
  const result = await db.settings.get(key);
  return result?.value;
}

export async function setSetting(key, value) {
  await db.settings.put({ key, value });
}

export async function getAllSettings() {
  const all = await db.settings.toArray();
  return Object.fromEntries(all.map(s => [s.key, s.value]));
}

// ============ EXPORT / IMPORT ============

// Never written to a backup file, and never taken from one. The Ollama address is here
// so that a shared backup can't send someone's questions to another server.
const SECRET_SETTINGS = ['apiKey', 'geminiKey', 'ollamaUrl'];

export function withoutSecrets(settings = {}) {
  return Object.fromEntries(
    Object.entries(settings).filter(([key]) => !SECRET_SETTINGS.includes(key))
  );
}

export async function exportAllData() {
  const data = {
    version: 1,
    exportedAt: new Date().toISOString(),
    devices: await db.devices.toArray(),
    manuals: (await db.manuals.toArray()).map(m => ({
      ...m,
      pdfBlob: null
    })),
    curricula: await db.curricula.toArray(),
    progress: await db.progress.toArray(),
    settings: withoutSecrets(await getAllSettings())
  };
  return JSON.stringify(data, null, 2);
}

export async function importData(jsonString) {
  const data = JSON.parse(jsonString);

  await db.transaction('rw', [db.devices, db.manuals, db.curricula, db.progress, db.settings], async () => {
    for (const device of data.devices || []) {
      const existing = await db.devices.get(device.id);
      if (!existing || new Date(device.updatedAt) > new Date(existing.updatedAt)) {
        await db.devices.put(device);
      }
    }

    // Backups hold the manual's text but not the PDF, so never replace a manual already here.
    for (const manual of data.manuals || []) {
      if (!await db.manuals.get(manual.id)) await db.manuals.put(manual);
    }

    for (const curriculum of data.curricula || []) {
      const existing = await db.curricula.get(curriculum.id);
      if (!existing || new Date(curriculum.updatedAt) > new Date(existing.updatedAt)) {
        await db.curricula.put(curriculum);
      }
    }

    for (const prog of data.progress || []) {
      const existing = await db.progress.get(prog.id);
      if (!existing) {
        await db.progress.put(prog);
      }
    }

    for (const [key, value] of Object.entries(withoutSecrets(data.settings))) {
      await db.settings.put({ key, value });
    }
  });

  return {
    devices: data.devices?.length || 0,
    curricula: data.curricula?.length || 0,
    progress: data.progress?.length || 0
  };
}
