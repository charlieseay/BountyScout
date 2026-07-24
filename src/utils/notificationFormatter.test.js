const { formatBountyNotification } = require('./notificationFormatter');

describe('formatBountyNotification', () => {
  test('should format single opportunity correctly', () => {
    expect(formatBountyNotification(1)).toBe('🎯 Bounty Alert: 1 New Opportunity found');
  });

  test('should format multiple opportunities correctly', () => {
    expect(formatBountyNotification(12)).toBe('🎯 Bounty Alert: 12 New Opportunities found');
  });

  test('should handle zero opportunities', () => {
    expect(formatBountyNotification(0)).toBe('🎯 Bounty Alert: 0 New Opportunities found');
  });

  test('should handle large numbers', () => {
    expect(formatBountyNotification(999)).toBe('🎯 Bounty Alert: 999 New Opportunities found');
  });

  test('should throw error for negative numbers', () => {
    expect(() => formatBountyNotification(-1)).toThrow('Count must be a non-negative number');
  });

  test('should throw error for non-number input', () => {
    expect(() => formatBountyNotification('12')).toThrow('Count must be a non-negative number');
  });
});
