import { describe, it, expect } from 'vitest';
import { validateDeviceName, validatePdfFile, validateApiKey } from '../../src/utils/validators';

describe('validators', () => {
  describe('validateDeviceName', () => {
    it('rejects empty name', () => expect(validateDeviceName('')).toBeTruthy());
    it('rejects whitespace-only', () => expect(validateDeviceName('   ')).toBeTruthy());
    it('accepts valid name', () => expect(validateDeviceName('Hydrasynth')).toBeNull());
    it('rejects over 100 chars', () => expect(validateDeviceName('A'.repeat(101))).toBeTruthy());
  });

  describe('validatePdfFile', () => {
    it('rejects null', () => expect(validatePdfFile(null)).toBeTruthy());
    it('rejects non-PDF', () => {
      expect(validatePdfFile({ name: 'doc.txt', size: 100 })).toBeTruthy();
    });
    it('rejects oversized file', () => {
      expect(validatePdfFile({ name: 'big.pdf', size: 60 * 1024 * 1024 })).toBeTruthy();
    });
    it('accepts valid PDF', () => {
      expect(validatePdfFile({ name: 'manual.pdf', size: 1024 })).toBeNull();
    });
  });

  describe('validateApiKey', () => {
    it('rejects empty', () => expect(validateApiKey('')).toBeTruthy());
    it('rejects wrong prefix', () => expect(validateApiKey('wrong-key')).toBeTruthy());
    it('accepts valid key', () => expect(validateApiKey('sk-ant-test123')).toBeNull());
  });
});
