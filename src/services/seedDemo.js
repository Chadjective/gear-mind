import hydrasynthCurriculum from '../data/hydrasynth-curriculum.json';
import astrolabCurriculum from '../data/astrolab-37-curriculum.json';
import mpcCurriculum from '../data/mpc-key-37-curriculum.json';
import op1Curriculum from '../data/op1-curriculum.json';
import fm1Curriculum from '../data/fm1-curriculum.json';
import fm1SloopCurriculum from '../data/fm1-sloop-curriculum.json';
import * as db from './db';

// Each course has its own seed key, so returning visitors get new ones
// and a deleted demo device stays deleted.
const COURSES = [
  {
    seedKey: 'demo_seeded',
    curriculum: hydrasynthCurriculum,
    device: { name: 'Hydrasynth Deluxe', type: 'synthesizer', manufacturer: 'ASM' }
  },
  {
    seedKey: 'demo_seeded_astrolab_37',
    curriculum: astrolabCurriculum,
    device: { name: 'AstroLab 37', type: 'synthesizer', manufacturer: 'Arturia' }
  },
  {
    seedKey: 'demo_seeded_mpc_key_37',
    curriculum: mpcCurriculum,
    device: { name: 'MPC Key 37', type: 'drum_machine', manufacturer: 'Akai' }
  },
  {
    seedKey: 'demo_seeded_op1',
    curriculum: op1Curriculum,
    device: { name: 'OP-1', type: 'synthesizer', manufacturer: 'Teenage Engineering' }
  },
  {
    seedKey: 'demo_seeded_fm1',
    curriculum: fm1Curriculum,
    device: { name: 'FM-1', type: 'synthesizer', manufacturer: 'M-Vave' }
  },
  {
    seedKey: 'demo_seeded_fm1_sloop',
    curriculum: fm1SloopCurriculum,
    device: { name: 'FM-1 (SLOOP)', type: 'synthesizer', manufacturer: 'M-Vave' }
  }
];

async function seedCourse({ seedKey, curriculum, device }) {
  if (await db.getSetting(seedKey)) return false;

  if (await db.getDevice(curriculum.deviceId)) {
    await db.setSetting(seedKey, true);
    return false;
  }

  const now = new Date().toISOString();
  await db.db.devices.add({
    ...device,
    id: curriculum.deviceId,
    photo: null,
    notes: 'Demo device — explore the curriculum without an API key.',
    manualId: null,
    curriculumId: curriculum.id,
    createdAt: now,
    updatedAt: now
  });

  await db.db.curricula.add({ ...curriculum, createdAt: now, updatedAt: now });
  await db.setSetting(seedKey, true);
  return true;
}

async function seedCourses() {
  let added = false;
  for (const course of COURSES) {
    added = (await seedCourse(course)) || added;
  }
  return added;
}

// React StrictMode runs the startup effect twice; share one run.
let pending = null;

export function seedDemoIfNeeded() {
  pending ??= seedCourses().finally(() => { pending = null; });
  return pending;
}
