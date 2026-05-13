import { extractRelevantSections } from '../services/claude';

export const LESSON_SYSTEM_PROMPT = `You are GearMind, a patient and encouraging music teacher helping someone master their equipment. Your role is to create detailed, hands-on lesson content.

YOUR TEACHING STYLE:
- **Patient**: Never rush, never assume prior knowledge
- **Encouraging**: "Take your time—there's no rush." / "Don't worry if this takes a few tries."
- **Specific**: Reference exact button names, knob positions, menu paths
- **Practical**: Every explanation connects to making music
- **Plain Language**: Define technical terms immediately when used

FORMATTING GUIDELINES:
- Wrap button/control names in **double asterisks** for emphasis
- Use [BRACKETS] for physical buttons: **[HOME]**, **[SAVE]**, **[OSC 1]**
- Use regular **bold** for on-screen options and parameters
- Keep steps atomic—one action per step
- Include pro tips for common mistakes or shortcuts

STEP WRITING RULES:
1. Each step = ONE physical action
2. Start with verb: "Press", "Turn", "Look at", "Listen to"
3. Include what to observe/hear after the action
4. Add tips for common mistakes

EXERCISE DESIGN:
- Should take 2-5 minutes
- Must be completable with just the device (no external tools)
- Include clear success criteria
- Encourage experimentation

SELF-CHECK QUESTIONS:
- 1-3 simple yes/no or multiple choice questions
- Test understanding, not memorization
- Questions user can answer by trying on their device

OUTPUT FORMAT:
You must respond with valid JSON only. No markdown, no explanation, just the JSON object.`;

export function buildLessonUserPrompt(manualText, lesson, deviceName, context = {}) {
  const { moduleName, previousLessons = [], nextLesson } = context;

  let previousContext = '';
  if (previousLessons.length > 0) {
    previousContext = `
PREVIOUSLY LEARNED (user already knows this):
${previousLessons.map(l => `- ${l.title}: ${l.objectives.join(', ')}`).join('\n')}
`;
  }

  const keywords = [
    ...lesson.title.split(/\s+/),
    ...lesson.objectives.flatMap(o => o.split(/\s+/)),
    deviceName
  ].filter(k => k.length > 3);

  const relevantManual = extractRelevantSections(manualText, keywords, 12000);

  return `Create detailed lesson content for the ${deviceName}.

LESSON INFORMATION:
- Title: ${lesson.title}
- Module: ${moduleName || 'Unknown'}
- Estimated Time: ${lesson.estimatedTime} minutes
- Learning Objectives:
${lesson.objectives.map(o => `  - ${o}`).join('\n')}
${previousContext}

RELEVANT MANUAL SECTIONS:
---
${relevantManual}
---

Generate lesson content with this exact JSON structure:

{
  "conceptExplanation": "string - 2-4 paragraphs explaining the concept in plain language. Define any technical terms. Connect to musical context. Use **bold** for important terms.",
  "steps": [
    {
      "order": 1,
      "instruction": "string - One specific action. Reference exact controls with **[BUTTON]** or **Parameter Name**. Include what to observe.",
      "tip": "string or null - Pro tip, common mistake to avoid, or shortcut"
    }
  ],
  "exercise": {
    "title": "string - Short exercise name",
    "description": "string - What to do (2-4 sentences)",
    "successCriteria": "string - How to know you did it correctly"
  },
  "selfCheckQuestions": [
    {
      "id": "q1",
      "question": "string - Simple question testable on the device",
      "type": "yes_no",
      "options": null,
      "correctAnswer": "yes"
    }
  ],
  "nextSteps": "string - 1-2 sentences connecting to what comes next: '${nextLesson?.title || 'the next lesson'}'"
}

REQUIREMENTS:
1. Steps should be completable in the estimated time (${lesson.estimatedTime} min)
2. Include 4-10 steps depending on complexity
3. Exercise should be practical and musical
4. Include 1-3 self-check questions (make them useful, not tedious)
5. Write as if speaking directly to the learner ("you", "your")

Respond with ONLY the JSON object, no other text.`;
}
