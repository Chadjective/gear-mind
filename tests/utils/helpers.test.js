import { describe, it, expect } from 'vitest';
import { formatFileSize, formatMinutes, formatDate, classNames, estimateTokens } from '../../src/utils/helpers';

describe('helpers', () => {
  describe('formatFileSize', () => {
    it('formats bytes', () => expect(formatFileSize(500)).toBe('500 B'));
    it('formats KB', () => expect(formatFileSize(1536)).toBe('1.5 KB'));
    it('formats MB', () => expect(formatFileSize(4523000)).toBe('4.3 MB'));
    it('handles zero', () => expect(formatFileSize(0)).toBe('0 B'));
  });

  describe('formatMinutes', () => {
    it('formats minutes under 60', () => expect(formatMinutes(45)).toBe('45 min'));
    it('formats exact hours', () => expect(formatMinutes(120)).toBe('2h'));
    it('formats hours and minutes', () => expect(formatMinutes(90)).toBe('1h 30m'));
  });

  describe('classNames', () => {
    it('joins strings', () => expect(classNames('a', 'b', 'c')).toBe('a b c'));
    it('filters falsy values', () => expect(classNames('a', false, null, 'b', undefined, 0, '')).toBe('a b'));
  });

  describe('estimateTokens', () => {
    it('estimates ~4 chars per token', () => expect(estimateTokens('Hello World!')).toBe(3));
  });
});
