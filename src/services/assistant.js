// Help chat. Answers come from Ollama on the user's own computer, or from Google Gemini
// with the user's own key. Neither is needed for the courses.
import { DEFAULT_OLLAMA_URL, GEMINI_MODELS } from '../utils/constants';

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

const MAX_PAGE_CHARS = 1500;
const STOP_WORDS = new Set(
  'the a an and or but if is are was to of in on at for with how do does did i my me it its this that what why when where can cant not no from be by you your'.split(' ')
);

const baseUrl = (url) => (url || DEFAULT_OLLAMA_URL).trim().replace(/\/+$/, '');

async function request(address, options, unreachable, service) {
  let response;
  try {
    response = await fetch(address, options);
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error(unreachable, { cause: err });
  }
  if (!response.ok) {
    const detail = await response.json().then(d => d.error?.message || d.error, () => null);
    throw new Error(detail || `${service} answered with an error (${response.status}).`);
  }
  return response;
}

const ollama = (url, path, options) => request(
  `${baseUrl(url)}${path}`,
  options,
  `Couldn't reach Ollama at ${baseUrl(url)}. Check that it is running and allows this site.`,
  'Ollama'
);

/** Reads a streamed reply line by line and returns everything the lines added up to. */
async function collect(response, textFrom, onText) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffered = '';
  let answer = '';

  const read = (line) => {
    const piece = textFrom(line.trim());
    if (!piece) return;
    answer += piece;
    onText?.(answer);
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

export async function listModels(url) {
  const response = await ollama(url, '/api/tags');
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

function ollamaText(line) {
  if (!line) return '';
  const data = JSON.parse(line);
  if (data.error) throw new Error(data.error);
  return data.message?.content;
}

function geminiText(line) {
  if (!line.startsWith('data:')) return '';
  const data = JSON.parse(line.slice(5));
  if (data.error) throw new Error(data.error.message);
  return (data.candidates?.[0]?.content?.parts || [])
    .filter(part => !part.thought)
    .map(part => part.text || '')
    .join('');
}

export function buildConnectPrompt(names, notes, basics) {
  return [
    'You help a musician connect their instruments to each other.',
    'Use only the connection notes below. Say what cable goes from which jack to which, and which device sets the tempo.',
    'If the notes do not cover something, say so and suggest checking the manual. Never invent a port or a menu.',
    `General rules:\n${basics.map(b => `- ${b}`).join('\n')}`,
    ...names.map(n => `${n}:\n${notes[n].map(line => `- ${line}`).join('\n')}`)
  ].join('\n\n');
}

/** Streams an answer from Ollama, calling onText with everything received so far. */
export async function askLocalModel({ url, model, system, history, onText, signal }) {
  const response = await ollama(url, '/api/chat', {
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
  return collect(response, ollamaText, onText);
}

/** The same for Gemini. The key goes in a header so it never appears in an address. */
export async function askGemini({ apiKey, model, system, history, onText, signal }) {
  const response = await request(
    `${GEMINI_URL}/${model || GEMINI_MODELS[0].id}:streamGenerateContent?alt=sse`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: history.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        }))
      })
    },
    "Couldn't reach Google. Check your internet connection.",
    'Gemini'
  );
  return collect(response, geminiText, onText);
}

/** Sends a question to whichever service is chosen in Settings. */
export function ask({ chatProvider, ollamaUrl, ollamaModel, geminiKey, geminiModel }, request) {
  return chatProvider === 'gemini'
    ? askGemini({ ...request, apiKey: geminiKey, model: geminiModel })
    : askLocalModel({ ...request, url: ollamaUrl, model: ollamaModel });
}
