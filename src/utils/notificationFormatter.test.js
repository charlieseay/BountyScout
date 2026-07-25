const { formatBountyNotification } = require('./notificationFormatter');

describe('formatBountyNotification', () => {
  test('should format single opportunity correctly', () => {
    expect(formatBountyNotification(1)).toBe('🎯 Bounty Alert: 1 New Opportunity found');
  });

  test('should format multiple opportunities correctly', () => {
    expect(formatBountyNotification(3)).toBe('🎯 Bounty Alert: 3 New Opportunities found');
    expect(formatBountyNotification(10)).toBe('🎯 Bounty Alert: 10 New Opportunities found');
  });

  test('should handle zero opportunities', () => {
    expect(formatBountyNotification(0)).toBe('🎯 Bounty Alert: No new opportunities found');
  });

  test('should throw error for invalid input', () => {
    expect(() => formatBountyNotification(-1)).toThrow('Count must be a non-negative number');
    expect(() => formatBountyNotification('3')).toThrow('Count must be a non-negative number');
    expect(() => formatBountyNotification(null)).toThrow('Count must be a non-negative number');
  });
});
