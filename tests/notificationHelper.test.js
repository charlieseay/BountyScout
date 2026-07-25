/**
 * Tests for notification helper
 */

const { formatBountyNotification } = require('../src/utils/notificationHelper');

describe('formatBountyNotification', () => {
  test('should format notification for single bounty correctly', () => {
    const bounties = [
      { id: 1, title: 'Test Bounty', reward: '$100' }
    ];

    const result = formatBountyNotification(bounties);

    expect(result).toBeDefined();
    expect(result.title).toBe('🎯 Bounty Alert: 1 New Opportunity found');
    expect(result.count).toBe(1);
    expect(result.bounties).toEqual(bounties);
  });

  test('should format notification for multiple bounties correctly', () => {
    const bounties = [
      { id: 1, title: 'Test Bounty 1', reward: '$100' },
      { id: 2, title: 'Test Bounty 2', reward: '$200' },
      { id: 3, title: 'Test Bounty 3', reward: '$300' }
    ];

    const result = formatBountyNotification(bounties);

    expect(result).toBeDefined();
    expect(result.title).toBe('🎯 Bounty Alert: 3 New Opportunities found');
    expect(result.count).toBe(3);
    expect(result.bounties).toEqual(bounties);
  });

  test('should use "Opportunities" (correct spelling) instead of "Opportunityies"', () => {
    const bounties = [
      { id: 1, title: 'Test 1' },
      { id: 2, title: 'Test 2' }
    ];

    const result = formatBountyNotification(bounties);

    expect(result.title).toContain('Opportunities');
    expect(result.title).not.toContain('Opportunityies');
  });

  test('should return null for empty bounties array', () => {
    const result = formatBountyNotification([]);
    expect(result).toBeNull();
  });

  test('should throw error for invalid input', () => {
    expect(() => formatBountyNotification(null)).toThrow('Invalid bounties data');
    expect(() => formatBountyNotification(undefined)).toThrow('Invalid bounties data');
    expect(() => formatBountyNotification('invalid')).toThrow('Invalid bounties data');
  });

  test('should handle large numbers correctly', () => {
    const bounties = new Array(100).fill({ id: 1, title: 'Test' });
    const result = formatBountyNotification(bounties);

    expect(result.title).toBe('🎯 Bounty Alert: 100 New Opportunities found');
    expect(result.count).toBe(100);
  });
});
