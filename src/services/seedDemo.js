import seedCurriculum from '../data/hydrasynth-curriculum.json';
import * as db from './db';

const DEMO_DEVICE_ID = 'device-hydrasynth-deluxe-001';
const SEED_KEY = 'demo_seeded';

export async function seedDemoIfNeeded() {
  const alreadySeeded = await db.getSetting(SEED_KEY);
  if (alreadySeeded) return false;

  const existing = await db.getDevice(DEMO_DEVICE_ID);
  if (existing) {
    await db.setSetting(SEED_KEY, true);
    return false;
  }

  await db.db.devices.add({
    id: DEMO_DEVICE_ID,
    name: 'Hydrasynth Deluxe',
    type: 'synthesizer',
    manufacturer: 'ASM',
    photo: null,
    notes: 'Demo device — explore the curriculum without an API key.',
    manualId: null,
    curriculumId: seedCurriculum.id,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });

  await db.db.curricula.add({
    ...seedCurriculum,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });

  await db.setSetting(SEED_KEY, true);
  return true;
}
