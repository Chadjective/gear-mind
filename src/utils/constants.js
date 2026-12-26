// One entry per task, so each can be tuned without touching the request code.
export const AI_TASKS = {
  curriculum: { model: 'claude-opus-5-6', effort: 'high', maxTokens: 64000 },
  lesson: { model: 'claude-sonnet-5-6', effort: 'medium', maxTokens: 32000 }
};

// Roughly half of the model's 1M-token context. Longer manuals are refused, not cut.
export const MAX_MANUAL_CHARS = 2_000_000;

export const DEVICE_TYPES = [
  { value: 'synthesizer', label: 'Synthesizer' },
  { value: 'midi_controller', label: 'MIDI Controller' },
  { value: 'effects_pedal', label: 'Effects Pedal' },
  { value: 'drum_machine', label: 'Drum Machine' },
  { value: 'audio_interface', label: 'Audio Interface' },
  { value: 'other', label: 'Other' }
];

export const DEVICE_TYPE_LABELS = Object.fromEntries(
  DEVICE_TYPES.map(t => [t.value, t.label])
);

export const STATUS_MESSAGES = {
  idle: '',
  reading: 'Reading your manual...',
  extracting: 'Understanding the content...',
  generating: 'Building your curriculum...',
  complete: 'Ready to learn!',
  error: 'Something went wrong on our end. Your progress is saved—try again in a moment.'
};

export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export const DEFAULT_OLLAMA_URL = 'http://localhost:11434';

export const CLAUDE_CHAT_MODELS = [
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5 (quick, cheapest)' },
  // fallback: if a safety check declines the question, Anthropic retries on another model.
  { id: 'claude-opus-5-6', label: 'Claude Opus 5.6 (thinks harder)', fallback: true }
];

export const GEMINI_MODELS = [
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (quick)' },
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (thinks harder)' }
];
