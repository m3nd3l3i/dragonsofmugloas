import { describe, it, expect } from 'vitest';
import { round, cn } from '../utils';

describe('utils', () => {
  describe('round', () => {
    it('rounds to 0 decimals by default', () => {
      expect(round(1.23)).toBe(1);
      expect(round(1.5)).toBe(2);
    });

    it('rounds to specified decimals', () => {
      expect(round(1.2345, 2)).toBe(1.23);
      expect(round(1.2355, 2)).toBe(1.24);
    });

    it('handles null/undefined', () => {
      expect(round(null)).toBe(0);
      expect(round(undefined)).toBe(0);
    });
  });

  describe('cn', () => {
    it('merges tailwind classes correctly', () => {
      // Note: cn is just a wrapper for clsx + twMerge
      expect(cn('class1', 'class2')).toContain('class1');
      expect(cn('class1', 'class2')).toContain('class2');
    });
  });
});
