import { describe, it, expect } from 'vitest';
import { withoutSecrets } from '../../src/services/db.js';

describe('withoutSecrets', () => {
  it('drops the API key and keeps other settings', () => {
    expect(withoutSecrets({ apiKey: 'sk-ant-test', geminiKey: 'g-test', theme: 'dark' })).toEqual({ theme: 'dark' });
  });

  it('handles a backup with no settings', () => {
    expect(withoutSecrets(undefined)).toEqual({});
  });
});
