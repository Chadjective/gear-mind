import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.stubGlobal('fetch', vi.fn());
vi.stubGlobal('crypto', { randomUUID: () => 'test-uuid' });

const { generateCurriculumOutline, generateLessonContent, extractRelevantSections } = await import('../../src/services/claude.js');
const { AI_TASKS, MAX_MANUAL_CHARS } = await import('../../src/utils/constants.js');

// A streamed Messages API reply: one thinking block, then one text block.
function reply(text, stopReason = 'end_turn') {
  const events = [
    { type: 'message_start', message: { id: 'msg_1', type: 'message', role: 'assistant', model: 'm', content: [], stop_reason: null, usage: { input_tokens: 1, output_tokens: 1 } } },
    { type: 'content_block_start', index: 0, content_block: { type: 'thinking', thinking: '', signature: '' } },
    { type: 'content_block_stop', index: 0 },
    { type: 'content_block_start', index: 1, content_block: { type: 'text', text: '' } },
    { type: 'content_block_delta', index: 1, delta: { type: 'text_delta', text } },
    { type: 'content_block_stop', index: 1 },
    { type: 'message_delta', delta: { stop_reason: stopReason }, usage: { output_tokens: 1 } },
    { type: 'message_stop' }
  ];
  const body = events.map(e => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join('');
  return new Response(body, { status: 200, headers: { 'content-type': 'text/event-stream' } });
}

describe('Claude API Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('generateCurriculumOutline', () => {
    it('reads the text block that follows thinking', async () => {
      fetch.mockResolvedValueOnce(reply(JSON.stringify({ title: 'Test Curriculum', modules: [] })));

      const result = await generateCurriculumOutline('manual text', 'Device', 'synthesizer', 'sk-ant-test');
      expect(result.title).toBe('Test Curriculum');
      expect(fetch).toHaveBeenCalledOnce();
    });

    it('sends the whole manual with the curriculum model and a schema', async () => {
      fetch.mockResolvedValueOnce(reply('{}'));
      const manual = 'a'.repeat(120000) + 'END-OF-MANUAL';

      await generateCurriculumOutline(manual, 'Dev', 'synth', 'sk-ant-test');
      const body = JSON.parse(fetch.mock.calls[0][1].body);
      expect(body.model).toBe(AI_TASKS.curriculum.model);
      expect(body.stream).toBe(true);
      expect(body.output_config.format.type).toBe('json_schema');
      expect(body.messages[0].content).toContain('END-OF-MANUAL');
    });

    it('refuses a manual that is too long instead of cutting it', async () => {
      await expect(
        generateCurriculumOutline('a'.repeat(MAX_MANUAL_CHARS + 1), 'Dev', 'synth', 'sk-ant-test')
      ).rejects.toThrow('too long');
      expect(fetch).not.toHaveBeenCalled();
    });

    it('reports a cut-off reply', async () => {
      fetch.mockResolvedValueOnce(reply('{"title":', 'max_tokens'));
      await expect(
        generateCurriculumOutline('text', 'device', 'type', 'sk-ant-test')
      ).rejects.toThrow('cut off');
    });

    it('explains a rejected key', async () => {
      fetch.mockResolvedValueOnce(new Response(
        JSON.stringify({ type: 'error', error: { type: 'authentication_error', message: 'invalid x-api-key' } }),
        { status: 401, headers: { 'content-type': 'application/json' } }
      ));

      await expect(
        generateCurriculumOutline('text', 'device', 'type', 'bad-key')
      ).rejects.toThrow('API key was rejected');
    });

    it('should throw when no API key provided', async () => {
      await expect(
        generateCurriculumOutline('text', 'device', 'type', '')
      ).rejects.toThrow('API key not configured');
    });
  });

  describe('generateLessonContent', () => {
    it('uses the lesson model', async () => {
      fetch.mockResolvedValueOnce(reply('{"nextSteps":"x"}'));
      const lesson = { title: 'Filters', objectives: ['Open the filter'], estimatedTime: 10 };

      await generateLessonContent('manual', lesson, 'Dev', {}, 'sk-ant-test');
      expect(JSON.parse(fetch.mock.calls[0][1].body).model).toBe(AI_TASKS.lesson.model);
    });
  });

  describe('extractRelevantSections', () => {
    it('should return relevant paragraphs sorted by score', () => {
      const text = 'The oscillator generates sound.\n\nThe filter shapes tone.\n\nOscillator waveforms include sine and saw.';
      const result = extractRelevantSections(text, ['oscillator', 'waveform'], 5000);
      expect(result).toContain('oscillator');
    });

    it('should fall back to truncated text when no matches', () => {
      const text = 'Nothing relevant here at all.';
      const result = extractRelevantSections(text, ['zzzznonexistent'], 100);
      expect(result).toBe(text.slice(0, 100));
    });

    it('should respect maxLength', () => {
      const text = 'A'.repeat(100) + '\n\n' + 'keyword '.repeat(50);
      const result = extractRelevantSections(text, ['keyword'], 50);
      expect(result.length).toBeLessThanOrEqual(100);
    });
  });
});
