/**
 * Tests for Bounty Notifier Service
 */

const BountyNotifier = require('../src/services/bountyNotifier');

describe('BountyNotifier', () => {
  let notifier;

  beforeEach(() => {
    notifier = new BountyNotifier();
  });

  describe('notifyNewBounties', () => {
    test('should notify new bounties successfully', async () => {
      const bounties = [
        { id: 1, title: 'Test Bounty 1', amount: 100 },
        { id: 2, title: 'Test Bounty 2', amount: 200 },
        { id: 3, title: 'Test Bounty 3', amount: 300 }
      ];

      const result = await notifier.notifyNewBounties(bounties);

      expect(result).toBeDefined();
      expect(result.title).toBe('🎯 Bounty Alert: 3 New Opportunities Found');
      expect(result.count).toBe(3);
      expect(notifier.getLastNotificationTime()).toBeDefined();
    });

    test('should handle empty bounties array', async () => {
      const result = await notifier.notifyNewBounties([]);
      expect(result).toBeNull();
    });

    test('should handle null bounties', async () => {
      const result = await notifier.notifyNewBounties(null);
      expect(result).toBeNull();
    });

    test('should update last notification time', async () => {
      const bounties = [{ id: 1, title: 'Test', amount: 100 }];
      
      expect(notifier.getLastNotificationTime()).toBeNull();
      
      await notifier.notifyNewBounties(bounties);
      
      expect(notifier.getLastNotificationTime()).toBeInstanceOf(Date);
    });
  });

  describe('clearQueue', () => {
    test('should clear notification queue', () => {
      notifier.notificationQueue = [1, 2, 3];
      notifier.clearQueue();
      expect(notifier.notificationQueue).toEqual([]);
    });
  });
});
