export const API_CONFIG = {
  model: 'claude-sonnet-4-20250514',
  maxTokensCurriculum: 8192,
  maxTokensLesson: 4096,
  maxManualLength: 50000,
  maxLessonContext: 12000,
  apiUrl: 'https://api.anthropic.com/v1/messages',
  apiVersion: '2023-06-01'
};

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
