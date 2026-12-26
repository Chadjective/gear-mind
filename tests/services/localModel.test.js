import { describe, it, expect, vi, afterEach } from 'vitest';
import { askLocalModel, buildSystemPrompt, findManualPages, listModels } from '../../src/services/localModel.js';

afterEach(() => vi.unstubAllGlobals());

const streamed = (...chunks) => new Response(new ReadableStream({
  start(controller) {
    chunks.forEach(c => controller.enqueue(new TextEncoder().encode(c)));
    controller.close();
  }
}));

describe('local model', () => {
  it('lists installed models', async () => {
    const fetch = vi.fn().mockResolvedValue(Response.json({ models: [{ name: 'llama3.2:3b' }] }));
    vi.stubGlobal('fetch', fetch);
    await expect(listModels('http://localhost:11434/')).resolves.toEqual(['llama3.2:3b']);
    expect(fetch.mock.calls[0][0]).toBe('http://localhost:11434/api/tags');
  });

  it('joins an answer split across network chunks', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(streamed(
      '{"message":{"content":"Press "}}\n{"mess',
      'age":{"content":"[PLAY]."}}\n{"done":true}'
    )));
    const seen = [];
    const answer = await askLocalModel({ model: 'm', system: 's', history: [], onText: t => seen.push(t) });
    expect(answer).toBe('Press [PLAY].');
    expect(seen).toEqual(['Press ', 'Press [PLAY].']);
  });

  it('explains when Ollama cannot be reached', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(listModels()).rejects.toThrow("Couldn't reach Ollama");
  });

  it('picks the manual pages that match the question', () => {
    const text = '--- Page 1 ---\nPower and setup\n\n--- Page 7 ---\nQuantize notes with timing correct\n\n--- Page 9 ---\nTiming';
    expect(findManualPages(text, 'How do I use timing correct?').map(p => p.page)).toEqual([7, 9]);
    expect(findManualPages(undefined, 'anything')).toEqual([]);
  });

  it('only allows page citations when pages are sent', () => {
    const base = { deviceName: 'OP-1', lesson: { title: 'Tape' }, content: { steps: [{ instruction: 'Press **[REC]**.' }] } };
    expect(buildSystemPrompt(base)).toContain('do not cite page numbers');
    expect(buildSystemPrompt(base)).toContain('1. Press [REC].');
    expect(buildSystemPrompt({ ...base, pages: [{ page: 4, text: 'x' }] })).toContain('[Page 4]');
  });
});
