/**
 * Tests for Notification Helper
 */

const { formatBountyNotification, sendNotification } = require('../src/utils/notificationHelper');

describe('Notification Helper', () => {
  describe('formatBountyNotification', () => {
    test('should format notification for single bounty correctly', () => {
      const bounties = [
        { id: 1, title: 'Test Bounty', amount: 100 }
      ];
      
      const result = formatBountyNotification(bounties);
      
      expect(result).toBeDefined();
      expect(result.title).toBe('🎯 Bounty Alert: 1 New Opportunity Found');
      expect(result.count).toBe(1);
      expect(result.bounties).toEqual(bounties);
    });

    test('should format notification for multiple bounties correctly', () => {
      const bounties = [
        { id: 1, title: 'Test Bounty 1', amount: 100 },
        { id: 2, title: 'Test Bounty 2', amount: 200 },
        { id: 3, title: 'Test Bounty 3', amount: 300 }
      ];
      
      const result = formatBountyNotification(bounties);
      
      expect(result).toBeDefined();
      expect(result.title).toBe('🎯 Bounty Alert: 3 New Opportunities Found');
      expect(result.count).toBe(3);
      expect(result.bounties).toEqual(bounties);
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

    test('should use correct plural form', () => {
      const oneBounty = formatBountyNotification([{ id: 1 }]);
      expect(oneBounty.title).toContain('Opportunity');
      expect(oneBounty.title).not.toContain('Opportunities');

      const twoBounties = formatBountyNotification([{ id: 1 }, { id: 2 }]);
      expect(twoBounties.title).toContain('Opportunities');
    });
  });

  describe('sendNotification', () => {
    test('should send notification successfully', async () => {
      const notificationData = {
        title: '🎯 Bounty Alert: 3 New Opportunities Found',
        count: 3,
        bounties: []
      };
      
      const result = await sendNotification(notificationData);
      
      expect(result).toEqual(notificationData);
    });

    test('should handle null notification data', async () => {
      const result = await sendNotification(null);
      expect(result).toBeUndefined();
    });
  });
});
