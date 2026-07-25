/**
 * Tests for Notification Helper
 */

const {
  formatNotificationTitle,
  validateNotificationData,
  createBountyNotification,
  NOTIFICATION_TYPES
} = require('../notificationHelper');

describe('Notification Helper', () => {
  describe('formatNotificationTitle', () => {
    test('should format title correctly for 1 opportunity', () => {
      const result = formatNotificationTitle(1);
      expect(result).toBe('🎯 Bounty Alert: 1 New Opportunity Found');
    });

    test('should format title correctly for multiple opportunities', () => {
      const result = formatNotificationTitle(3);
      expect(result).toBe('🎯 Bounty Alert: 3 New Opportunities Found');
    });

    test('should format title correctly for 0 opportunities', () => {
      const result = formatNotificationTitle(0);
      expect(result).toBe('🎯 Bounty Alert: New Opportunities Found');
    });

    test('should handle null input gracefully', () => {
      const result = formatNotificationTitle(null);
      expect(result).toBe('🎯 Bounty Alert: New Opportunities Found');
    });

    test('should handle undefined input gracefully', () => {
      const result = formatNotificationTitle(undefined);
      expect(result).toBe('🎯 Bounty Alert: New Opportunities Found');
    });

    test('should handle negative numbers gracefully', () => {
      const result = formatNotificationTitle(-5);
      expect(result).toBe('🎯 Bounty Alert: New Opportunities Found');
    });

    test('should handle non-number input gracefully', () => {
      const result = formatNotificationTitle('three');
      expect(result).toBe('🎯 Bounty Alert: New Opportunities Found');
    });

    test('should format title correctly for large numbers', () => {
      const result = formatNotificationTitle(100);
      expect(result).toBe('🎯 Bounty Alert: 100 New Opportunities Found');
    });
  });

  describe('validateNotificationData', () => {
    test('should return true for valid object', () => {
      const result = validateNotificationData({ title: 'Test' });
      expect(result).toBe(true);
    });

    test('should return false for null', () => {
      const result = validateNotificationData(null);
      expect(result).toBe(false);
    });

    test('should return false for undefined', () => {
      const result = validateNotificationData(undefined);
      expect(result).toBe(false);
    });

    test('should return false for non-object types', () => {
      expect(validateNotificationData('string')).toBe(false);
      expect(validateNotificationData(123)).toBe(false);
      expect(validateNotificationData(true)).toBe(false);
    });
  });

  describe('createBountyNotification', () => {
    test('should create notification with correct structure', () => {
      const opportunities = [
        { id: 1, title: 'Bug Fix' },
        { id: 2, title: 'Feature Request' }
      ];
      const result = createBountyNotification(2, opportunities);

      expect(result).toHaveProperty('type', NOTIFICATION_TYPES.BOUNTY_ALERT);
      expect(result).toHaveProperty('title', '🎯 Bounty Alert: 2 New Opportunities Found');
      expect(result).toHaveProperty('count', 2);
      expect(result).toHaveProperty('opportunities', opportunities);
      expect(result).toHaveProperty('timestamp');
    });

    test('should handle empty opportunities array', () => {
      const result = createBountyNotification(0, []);
      expect(result.opportunities).toEqual([]);
      expect(result.count).toBe(0);
    });

    test('should use default empty array if opportunities not provided', () => {
      const result = createBountyNotification(5);
      expect(result.opportunities).toEqual([]);
      expect(result.count).toBe(5);
    });

    test('should include valid ISO timestamp', () => {
      const result = createBountyNotification(1);
      const timestamp = new Date(result.timestamp);
      expect(timestamp).toBeInstanceOf(Date);
      expect(timestamp.toString()).not.toBe('Invalid Date');
    });
  });
});
