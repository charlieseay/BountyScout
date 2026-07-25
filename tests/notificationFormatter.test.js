const { formatBountyNotification } = require('../src/utils/notificationFormatter');

describe('formatBountyNotification', () => {
  test('should format message correctly for single opportunity', () => {
    const result = formatBountyNotification(1);
    expect(result).toBe('🎯 Bounty Alert: 1 New Opportunity found');
  });

  test('should format message correctly for multiple opportunities', () => {
    const result = formatBountyNotification(12);
    expect(result).toBe('🎯 Bounty Alert: 12 New Opportunities found');
  });

  test('should format message correctly for zero opportunities', () => {
    const result = formatBountyNotification(0);
    expect(result).toBe('🎯 Bounty Alert: 0 New Opportunities found');
  });

  test('should throw error for negative count', () => {
    expect(() => formatBountyNotification(-1)).toThrow('Count must be a non-negative number');
  });

  test('should throw error for non-number input', () => {
    expect(() => formatBountyNotification('12')).toThrow('Count must be a non-negative number');
  });

  test('should throw error for null input', () => {
    expect(() => formatBountyNotification(null)).toThrow('Count must be a non-negative number');
  });

  test('should throw error for undefined input', () => {
    expect(() => formatBountyNotification(undefined)).toThrow('Count must be a non-negative number');
  });
});
