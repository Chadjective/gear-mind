import { describe, it, expect } from 'vitest';
import { getDemoLesson } from '../../src/data/demo-lessons';
import hydrasynth from '../../src/data/hydrasynth-curriculum.json';
import astrolab from '../../src/data/astrolab-37-curriculum.json';
import mpc from '../../src/data/mpc-key-37-curriculum.json';
import op1 from '../../src/data/op1-curriculum.json';
import fm1 from '../../src/data/fm1-curriculum.json';
import fm1Sloop from '../../src/data/fm1-sloop-curriculum.json';

describe('demo lessons', () => {
  it.each([hydrasynth, astrolab, mpc, op1, fm1, fm1Sloop])('covers every lesson in $title', (curriculum) => {
    for (const lesson of curriculum.modules.flatMap((m) => m.lessons)) {
      const content = getDemoLesson(curriculum.id, lesson.id);
      expect(content, lesson.id).not.toBeNull();
      for (const q of content.selfCheckQuestions) {
        if (q.type === 'multiple_choice') expect(q.options[q.correctAnswer], lesson.id).toBeDefined();
      }
    }
  });

  it('keeps each course to its own lessons', () => {
    expect(getDemoLesson('another-curriculum', 'lesson-1-1')).toBeNull();
    expect(getDemoLesson(astrolab.id, 'lesson-1-1')).not.toBe(getDemoLesson(hydrasynth.id, 'lesson-1-1'));
  });
});
