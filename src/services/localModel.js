// Help chat that talks to Ollama on the user's own computer. Nothing here uses an API key.
import { DEFAULT_OLLAMA_URL } from '../utils/constants';

const MAX_PAGE_CHARS = 1500;
const STOP_WORDS = new Set(
  'the a an and or but if is are was to of in on at for with how do does did i my me it its this that what why when where can cant not no from be by you your'.split(' ')
);

const baseUrl = (url) => (url || DEFAULT_OLLAMA_URL).trim().replace(/\/+$/, '');

async function request(url, path, options) {
  let response;
  try {
    response = await fetch(`${baseUrl(url)}${path}`, options);
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error(`Couldn't reach Ollama at ${baseUrl(url)}. Check that it is running and allows this site.`, { cause: err });
  }
  if (!response.ok) {
    const detail = await response.json().then(d => d.error, () => null);
    throw new Error(detail || `Ollama answered with an error (${response.status}).`);
  }
  return response;
}

export async function listModels(url) {
  const response = await request(url, '/api/tags');
  const data = await response.json();
  return (data.models || []).map(m => m.name);
}

/** Pages of an uploaded manual that share the most words with the question. */
export function findManualPages(extractedText, question, limit = 3) {
  if (!extractedText) return [];
  const words = [...new Set(question.toLowerCase().match(/[a-z0-9]+/g) || [])]
    .filter(w => w.length > 1 && !STOP_WORDS.has(w));

  const parts = extractedText.split(/--- Page (\d+) ---/);
  const pages = [];
  for (let i = 1; i < parts.length; i += 2) {
    const text = parts[i + 1].trim();
    const found = new Set(text.toLowerCase().match(/[a-z0-9]+/g) || []);
    const score = words.filter(w => found.has(w)).length;
    if (score > 0) pages.push({ page: Number(parts[i]), text: text.slice(0, MAX_PAGE_CHARS), score });
  }
  return pages.sort((a, b) => b.score - a.score || a.page - b.page).slice(0, limit);
}

const plain = (text = '') => text.replace(/\*\*/g, '');

export function buildSystemPrompt({ deviceName, lesson, content, pages = [] }) {
  const steps = (content?.steps || []).map((s, i) => `${i + 1}. ${plain(s.instruction)}`).join('\n');
  const manual = pages.length
    ? `Manual pages (cite them as "manual page N"):\n${pages.map(p => `[Page ${p.page}]\n${p.text}`).join('\n\n')}`
    : 'No manual pages are available, so do not cite page numbers.';

  return [
    `You help a musician who is stuck while learning the ${deviceName}.`,
    'Answer in a few short sentences or steps, using only the lesson and manual pages below.',
    'If they do not cover the question, say so plainly. Never guess a button name.',
    `Lesson: ${lesson.title}`,
    plain(content?.conceptExplanation),
    steps,
    manual
  ].filter(Boolean).join('\n\n');
}

/** Streams an answer, calling onText with everything received so far. */
export async function askLocalModel({ url, model, system, history, onText, signal }) {
  const response = await request(url, '/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: system }, ...history],
      stream: true,
      options: { num_ctx: 8192 }
    })
  });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffered = '';
  let answer = '';

  const read = (line) => {
    if (!line.trim()) return;
    const data = JSON.parse(line);
    if (data.error) throw new Error(data.error);
    if (data.message?.content) {
      answer += data.message.content;
      onText?.(answer);
    }
  };

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffered += decoder.decode(value, { stream: true });
    const lines = buffered.split('\n');
    buffered = lines.pop();
    lines.forEach(read);
  }
  read(buffered + decoder.decode());

  if (!answer) throw new Error('The model sent back an empty answer. Try again or pick another model.');
  return answer;
}
