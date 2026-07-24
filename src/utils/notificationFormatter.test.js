const { formatBountyNotification } = require('./notificationFormatter');

describe('formatBountyNotification', () => {
  test('formats single opportunity correctly', () => {
    expect(formatBountyNotification(1)).toBe('🎯 Bounty Alert: 1 New Opportunity found');
  });

  test('formats multiple opportunities correctly', () => {
    expect(formatBountyNotification(12)).toBe('🎯 Bounty Alert: 12 New Opportunities found');
  });

  test('formats zero opportunities correctly', () => {
    expect(formatBountyNotification(0)).toBe('🎯 Bounty Alert: 0 New Opportunities found');
  });

  test('throws error for negative numbers', () => {
    expect(() => formatBountyNotification(-1)).toThrow('Count must be a non-negative number');
  });

  test('throws error for non-number input', () => {
    expect(() => formatBountyNotification('12')).toThrow('Count must be a non-negative number');
  });

  test('throws error for null input', () => {
    expect(() => formatBountyNotification(null)).toThrow('Count must be a non-negative number');
  });
});
