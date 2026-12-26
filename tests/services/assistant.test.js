import { describe, it, expect, vi, afterEach } from 'vitest';
import { connectionNotes, connectionBasics } from '../../src/data/connections.js';
import { ask, askLocalModel, buildConnectPrompt, buildSystemPrompt, findManualPages, listModels } from '../../src/services/assistant.js';

afterEach(() => vi.unstubAllGlobals());

const streamed = (...chunks) => new Response(new ReadableStream({
  start(controller) {
    chunks.forEach(c => controller.enqueue(new TextEncoder().encode(c)));
    controller.close();
  }
}));

const claude = vi.hoisted(() => ({ requests: [], replies: [] }));
vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    beta = {
      messages: {
        stream: (body) => {
          claude.requests.push(structuredClone(body));
          const reply = claude.replies.shift();
          let listen;
          return {
            on: (event, handler) => { listen = handler; },
            finalMessage: async () => {
              reply.content.forEach(b => b.type === 'text' && listen(b.text));
              return reply;
            }
          };
        }
      }
    };
  }
}));

describe('help chat', () => {
  it('asks Claude to search, carries on after a pause and lists what it cited', async () => {
    const cite = { url: 'https://example.com/fm1', title: 'FM-1 firmware' };
    claude.replies.push(
      { stop_reason: 'pause_turn', content: [{ type: 'server_tool_use', id: 't', name: 'web_search' }] },
      { stop_reason: 'end_turn', content: [{ type: 'text', text: 'Update it.', citations: [cite, cite] }] }
    );
    const onSources = vi.fn();
    await expect(ask(
      { chatProvider: 'claude', apiKey: 'k', claudeModel: 'claude-haiku-5-5', webSearch: true },
      { system: 's', history: [{ role: 'user', content: 'q' }], onSources }
    )).resolves.toBe('Update it.');
    expect(claude.requests[0].tools[0].type).toBe('web_search_20250305');
    expect(claude.requests[0]).not.toHaveProperty('fallbacks');
    expect(claude.requests[1].messages.map(m => m.role)).toEqual(['user', 'assistant']);
    expect(onSources).toHaveBeenCalledWith({ sources: [cite], suggestions: '' });
  });

  it('turns on Google Search and passes on its links and suggestions', async () => {
    const fetch = vi.fn().mockResolvedValue(streamed(
      'data: {"candidates":[{"content":{"parts":[{"text":"Yes."}]},"groundingMetadata":{"groundingChunks":[{"web":{"uri":"https://example.com/a","title":"example.com"}},{"web":{"uri":"javascript:alert(1)","title":"bad"}}],"searchEntryPoint":{"renderedContent":"<div>chips</div>"}}}]}\r\n\r\n'
    ));
    vi.stubGlobal('fetch', fetch);
    const onSources = vi.fn();
    await ask({ chatProvider: 'gemini', geminiKey: 'k', webSearch: true }, { system: 's', history: [], onSources });
    expect(JSON.parse(fetch.mock.calls[0][1].body).tools).toEqual([{ google_search: {} }]);
    expect(onSources).toHaveBeenCalledWith({ sources: [{ url: 'https://example.com/a', title: 'example.com' }], suggestions: '<div>chips</div>' });
  });

  it('sends Gemini the key in a header and reads its stream', async () => {
    const fetch = vi.fn().mockResolvedValue(streamed(
      'data: {"candidates":[{"content":{"parts":[{"text":"Use "}]}}]}\r\n\r\nda',
      'ta: {"candidates":[{"content":{"parts":[{"text":"MIDI."}]},"finishReason":"STOP"}]}\r\n\r\n'
    ));
    vi.stubGlobal('fetch', fetch);
    const history = [{ role: 'user', content: 'a' }, { role: 'assistant', content: 'b' }, { role: 'user', content: 'c' }];
    await expect(ask({ chatProvider: 'gemini', geminiKey: 'test-key', geminiModel: 'gemini-3.8-flash' }, { system: 's', history }))
      .resolves.toBe('Use MIDI.');
    const [address, options] = fetch.mock.calls[0];
    expect(address).toContain('/gemini-3.8-flash:streamGenerateContent?alt=sse');
    expect(address).not.toContain('test-key');
    expect(options.headers['x-goog-api-key']).toBe('test-key');
    expect(JSON.parse(options.body).contents.map(c => c.role)).toEqual(['user', 'model', 'user']);
  });

  it('passes on the reason Gemini gives for refusing a key', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ error: { message: 'API key not valid.' } }, { status: 400 })));
    await expect(ask({ chatProvider: 'gemini', geminiKey: 'x' }, { system: 's', history: [] })).rejects.toThrow('API key not valid.');
  });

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

  it('sends notes only for the instruments picked', () => {
    const prompt = buildConnectPrompt(['OP-1', 'FM-1'], connectionNotes, connectionBasics);
    expect(prompt).toContain('OP-1:');
    expect(prompt).toContain('FM-1:');
    expect(prompt).not.toContain('MPC Key 37:');
  });

  it('only allows page citations when pages are sent', () => {
    const base = { deviceName: 'OP-1', lesson: { title: 'Tape' }, content: { steps: [{ instruction: 'Press **[REC]**.' }] } };
    expect(buildSystemPrompt(base)).toContain('do not cite page numbers');
    expect(buildSystemPrompt(base)).toContain('1. Press [REC].');
    expect(buildSystemPrompt({ ...base, pages: [{ page: 4, text: 'x' }] })).toContain('[Page 4]');
  });
});
