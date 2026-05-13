import { API_CONFIG } from '../utils/constants';
import { CURRICULUM_SYSTEM_PROMPT, buildCurriculumUserPrompt } from '../prompts/curriculumPrompt';
import { LESSON_SYSTEM_PROMPT, buildLessonUserPrompt } from '../prompts/lessonPrompt';

async function callClaude(systemPrompt, userMessage, apiKey, maxTokens = API_CONFIG.maxTokensLesson) {
  if (!apiKey) {
    throw new Error('Anthropic API key not configured. Add it in Settings.');
  }

  const response = await fetch(API_CONFIG.apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': API_CONFIG.apiVersion,
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: API_CONFIG.model,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }]
    })
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `API error: ${response.status}`);
  }

  const data = await response.json();
  return data.content[0].text;
}

function parseJsonResponse(text) {
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) cleaned = cleaned.slice(7);
  else if (cleaned.startsWith('```')) cleaned = cleaned.slice(3);
  if (cleaned.endsWith('```')) cleaned = cleaned.slice(0, -3);
  return JSON.parse(cleaned.trim());
}

export async function generateCurriculumOutline(manualText, deviceName, deviceType, apiKey) {
  const userMessage = buildCurriculumUserPrompt(manualText, deviceName, deviceType);
  const response = await callClaude(CURRICULUM_SYSTEM_PROMPT, userMessage, apiKey, API_CONFIG.maxTokensCurriculum);
  return parseJsonResponse(response);
}

export async function generateLessonContent(manualText, lesson, deviceName, context, apiKey) {
  const userMessage = buildLessonUserPrompt(manualText, lesson, deviceName, context);
  const response = await callClaude(LESSON_SYSTEM_PROMPT, userMessage, apiKey, API_CONFIG.maxTokensLesson);
  return parseJsonResponse(response);
}

export function extractRelevantSections(fullManualText, keywords, maxLength = 15000) {
  const paragraphs = fullManualText.split(/\n\n+/);
  const scored = [];

  for (const para of paragraphs) {
    const lowerPara = para.toLowerCase();
    let score = 0;
    for (const keyword of keywords) {
      const lowerKeyword = keyword.toLowerCase();
      const matches = (lowerPara.match(new RegExp(lowerKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
      score += matches * keyword.length;
    }
    if (score > 0) scored.push({ text: para, score });
  }

  scored.sort((a, b) => b.score - a.score);

  let result = '';
  for (const item of scored) {
    if (result.length + item.text.length > maxLength) break;
    result += item.text + '\n\n';
  }

  return result.trim() || fullManualText.slice(0, maxLength);
}
