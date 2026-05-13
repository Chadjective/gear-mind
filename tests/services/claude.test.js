import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.stubGlobal('fetch', vi.fn());
vi.stubGlobal('crypto', { randomUUID: () => 'test-uuid' });

const { generateCurriculumOutline, generateLessonContent, extractRelevantSections } = await import('../../src/services/claude.js');

describe('Claude API Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('generateCurriculumOutline', () => {
    it('should parse JSON from response', async () => {
      const mockData = { title: 'Test Curriculum', modules: [] };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ content: [{ text: JSON.stringify(mockData) }] })
      });

      const result = await generateCurriculumOutline('manual text', 'Device', 'synthesizer', 'sk-ant-test');
      expect(result.title).toBe('Test Curriculum');
      expect(fetch).toHaveBeenCalledOnce();
    });

    it('should handle markdown-wrapped JSON', async () => {
      const mockData = { title: 'Wrapped' };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ content: [{ text: '```json\n' + JSON.stringify(mockData) + '\n```' }] })
      });

      const result = await generateCurriculumOutline('manual', 'Dev', 'synth', 'sk-ant-test');
      expect(result.title).toBe('Wrapped');
    });

    it('should throw on API error', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 401,
        json: () => Promise.resolve({ error: { message: 'Invalid API key' } })
      });

      await expect(
        generateCurriculumOutline('text', 'device', 'type', 'bad-key')
      ).rejects.toThrow('Invalid API key');
    });

    it('should throw when no API key provided', async () => {
      await expect(
        generateCurriculumOutline('text', 'device', 'type', '')
      ).rejects.toThrow('API key not configured');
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
