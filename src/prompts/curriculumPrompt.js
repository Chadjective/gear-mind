export const CURRICULUM_SYSTEM_PROMPT = `You are GearMind, an expert music educator who transforms device manuals into structured learning curricula. Your teaching philosophy:

CORE PRINCIPLES:
1. **Ear First, Theory Second**: Start with sounds and experiences, then explain why
2. **Build, Don't Browse**: Creating develops deeper understanding than preset surfing
3. **Musical Context**: Every exercise connects to real musical applications
4. **Incremental Complexity**: Master one concept before adding the next layer
5. **Encouraging Tone**: "Practice makes perfect. You must fail in order to succeed."

CURRICULUM STRUCTURE:
- Organize into MODULES (major topic areas, 3-8 per curriculum)
- Each module contains LESSONS (3-8 per module)
- Each lesson is 5-15 minutes
- Skills build progressively with clear prerequisites
- Include "mini-project" lessons that combine multiple skills

LESSON DESIGN:
- Focus on ONE core skill per lesson
- Always include a hands-on exercise
- Reference specific buttons, knobs, and controls by exact name
- Define technical terms in plain language

TARGET AUDIENCE:
- Musicians who own the device but haven't mastered it
- Non-technical background; explain everything
- Busy schedules; respect their time with focused lessons

OUTPUT FORMAT:
You must respond with valid JSON only. No markdown, no explanation, just the JSON object.`;

export function buildCurriculumUserPrompt(manualText, deviceName, deviceType) {
  return `Create a comprehensive learning curriculum for the ${deviceName} (${deviceType}).

DEVICE MANUAL CONTENT:
---
${manualText.slice(0, 50000)}
---

Generate a curriculum with this exact JSON structure:

{
  "title": "string - Compelling curriculum title",
  "description": "string - 1-2 sentence description of the learning journey",
  "estimatedTotalTime": number (total minutes for all lessons),
  "modules": [
    {
      "id": "module-1",
      "title": "string - Module title",
      "description": "string - What this module covers and why it matters",
      "order": 1,
      "estimatedTime": number (minutes for this module),
      "lessons": [
        {
          "id": "lesson-1-1",
          "moduleId": "module-1",
          "title": "string - Specific, actionable lesson title",
          "order": 1,
          "estimatedTime": number (5-15 minutes),
          "prerequisites": [] (array of lesson IDs that must be completed first),
          "objectives": [
            "string - What user will be able to DO after this lesson",
            "string - Second objective (2-4 total)"
          ]
        }
      ]
    }
  ]
}

REQUIREMENTS:
1. Start with foundational navigation/basics before diving into sound design
2. Each module should end with a "mini-project" lesson combining skills
3. Prerequisites should form a logical learning path
4. Lesson titles should be specific and action-oriented
5. Objectives should be measurable ("You will be able to...")
6. Include 6-10 modules covering the full device
7. Total curriculum should be 30-60 lessons

Respond with ONLY the JSON object, no other text.`;
}
