const { formatBountyAlertTitle } = require('../src/utils/notificationFormatter');

describe('formatBountyAlertTitle', () => {
  test('should format title correctly for single opportunity', () => {
    const result = formatBountyAlertTitle(1);
    expect(result).toBe('🎯 Bounty Alert: 1 New Opportunity found');
  });

  test('should format title correctly for multiple opportunities', () => {
    const result = formatBountyAlertTitle(15);
    expect(result).toBe('🎯 Bounty Alert: 15 New Opportunities found');
  });

  test('should format title correctly for zero opportunities', () => {
    const result = formatBountyAlertTitle(0);
    expect(result).toBe('🎯 Bounty Alert: 0 New Opportunities found');
  });

  test('should format title correctly for large numbers', () => {
    const result = formatBountyAlertTitle(1000);
    expect(result).toBe('🎯 Bounty Alert: 1000 New Opportunities found');
  });

  test('should throw error for invalid input', () => {
    expect(() => formatBountyAlertTitle('invalid')).toThrow('Count must be a non-negative number');
    expect(() => formatBountyAlertTitle(-1)).toThrow('Count must be a non-negative number');
    expect(() => formatBountyAlertTitle(null)).toThrow('Count must be a non-negative number');
  });
});
