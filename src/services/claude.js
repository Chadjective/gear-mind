import { AI_TASKS, MAX_MANUAL_CHARS } from '../utils/constants';
import { CURRICULUM_SYSTEM_PROMPT, buildCurriculumUserPrompt } from '../prompts/curriculumPrompt';
import { LESSON_SYSTEM_PROMPT, buildLessonUserPrompt } from '../prompts/lessonPrompt';
import { CURRICULUM_SCHEMA, LESSON_SCHEMA } from './outputSchemas';

const STOP_MESSAGES = {
  max_tokens: 'The reply was too long and got cut off. Please try again.',
  refusal: 'Claude declined to answer this request.',
  schema_enforcement_failed: 'Claude returned a badly formed reply. Please try again.'
};

export function describeError(Anthropic, err) {
  if (err instanceof Anthropic.AuthenticationError) {
    return 'Your Anthropic API key was rejected. Check it in Settings.';
  }
  if (err instanceof Anthropic.RateLimitError) {
    return 'Anthropic is rate limiting this key. Wait a minute and try again.';
  }
  if (err instanceof Anthropic.APIConnectionError) {
    return 'Could not reach Anthropic. Check your connection and try again.';
  }
  return err.error?.error?.message || err.message;
}

async function callClaude(task, system, userMessage, schema, apiKey) {
  if (!apiKey) {
    throw new Error('Anthropic API key not configured. Add it in Settings.');
  }

  // Loaded on first use so it stays out of the startup bundle.
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  // The user's own key, used from their own browser.
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  const { model, effort, maxTokens } = AI_TASKS[task];

  let message;
  try {
    message = await client.beta.messages
      .stream({
        model,
        max_tokens: maxTokens,
        system,
        messages: [{ role: 'user', content: userMessage }],
        output_config: { effort, format: { type: 'json_schema', schema } },
        // If a safety check declines the request, Anthropic retries it on another model.
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default'
      })
      .finalMessage();
  } catch (err) {
    throw new Error(describeError(Anthropic, err), { cause: err });
  }

  if (message.stop_reason !== 'end_turn') {
    throw new Error(STOP_MESSAGES[message.stop_reason] || `No usable reply (${message.stop_reason}).`);
  }

  // Thinking blocks come first, so pick the text block by type.
  const text = message.content.findLast(block => block.type === 'text')?.text;
  if (!text) throw new Error('Claude returned an empty reply. Please try again.');
  return JSON.parse(text);
}

export async function generateCurriculumOutline(manualText, deviceName, deviceType, apiKey) {
  if (manualText.length > MAX_MANUAL_CHARS) {
    throw new Error('This manual is too long to process in one go. Try splitting the PDF.');
  }
  const userMessage = buildCurriculumUserPrompt(manualText, deviceName, deviceType);
  return callClaude('curriculum', CURRICULUM_SYSTEM_PROMPT, userMessage, CURRICULUM_SCHEMA, apiKey);
}

export async function generateLessonContent(manualText, lesson, deviceName, context, apiKey) {
  const userMessage = buildLessonUserPrompt(manualText, lesson, deviceName, context);
  return callClaude('lesson', LESSON_SYSTEM_PROMPT, userMessage, LESSON_SCHEMA, apiKey);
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
