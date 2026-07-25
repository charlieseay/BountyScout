/**
 * Tests for Notification Helper
 */

const { fixTypos, formatBountyAlertTitle, createBountyNotification } = require('../src/utils/notificationHelper');

describe('NotificationHelper', () => {
  describe('fixTypos', () => {
    test('should fix "Opportunityies" typo', () => {
      const input = '🎯 Bounty Alert: 3 New Opportunityies found';
      const expected = '🎯 Bounty Alert: 3 New Opportunities found';
      expect(fixTypos(input)).toBe(expected);
    });

    test('should fix lowercase "opportunityies" typo', () => {
      const input = 'Found 5 new opportunityies';
      const expected = 'Found 5 new opportunities';
      expect(fixTypos(input)).toBe(expected);
    });

    test('should handle null or undefined input', () => {
      expect(fixTypos(null)).toBe(null);
      expect(fixTypos(undefined)).toBe(undefined);
    });

    test('should handle non-string input', () => {
      expect(fixTypos(123)).toBe(123);
      expect(fixTypos({})).toEqual({});
    });

    test('should not modify strings without typos', () => {
      const input = '🎯 Bounty Alert: 3 New Opportunities found';
      expect(fixTypos(input)).toBe(input);
    });
  });

  describe('formatBountyAlertTitle', () => {
    test('should format title with singular opportunity', () => {
      const result = formatBountyAlertTitle(1);
      expect(result).toBe('🎯 Bounty Alert: 1 New Opportunity found');
    });

    test('should format title with plural opportunities', () => {
      const result = formatBountyAlertTitle(3);
      expect(result).toBe('🎯 Bounty Alert: 3 New Opportunities found');
    });

    test('should handle zero opportunities', () => {
      const result = formatBountyAlertTitle(0);
      expect(result).toBe('🎯 Bounty Alert: 0 New Opportunities found');
    });

    test('should throw error for negative count', () => {
      expect(() => formatBountyAlertTitle(-1)).toThrow('Count must be a non-negative number');
    });

    test('should throw error for non-number count', () => {
      expect(() => formatBountyAlertTitle('3')).toThrow('Count must be a non-negative number');
    });
  });

  describe('createBountyNotification', () => {
    test('should create notification object with correct structure', () => {
      const opportunities = [
        { id: 1, title: 'Bug Bounty 1' },
        { id: 2, title: 'Bug Bounty 2' }
      ];
      const result = createBountyNotification(2, opportunities);
      
      expect(result).toHaveProperty('title');
      expect(result).toHaveProperty('count', 2);
      expect(result).toHaveProperty('opportunities', opportunities);
      expect(result).toHaveProperty('timestamp');
      expect(result.title).toBe('🎯 Bounty Alert: 2 New Opportunities found');
    });

    test('should handle empty opportunities array', () => {
      const result = createBountyNotification(0, []);
      expect(result.count).toBe(0);
      expect(result.opportunities).toEqual([]);
    });

    test('should use default empty array if opportunities not provided', () => {
      const result = createBountyNotification(5);
      expect(result.opportunities).toEqual([]);
    });

    test('should throw error for invalid count', () => {
      expect(() => createBountyNotification(-1, [])).toThrow('Count must be a non-negative number');
    });

    test('should throw error for non-array opportunities', () => {
      expect(() => createBountyNotification(1, 'not an array')).toThrow('Opportunities must be an array');
    });

    test('should include valid ISO timestamp', () => {
      const result = createBountyNotification(1, []);
      const timestamp = new Date(result.timestamp);
      expect(timestamp).toBeInstanceOf(Date);
      expect(timestamp.toISOString()).toBe(result.timestamp);
    });
  });
});