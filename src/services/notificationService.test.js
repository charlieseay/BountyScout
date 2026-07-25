const NotificationService = require('./notificationService');

describe('NotificationService', () => {
  let service;

  beforeEach(() => {
    service = new NotificationService();
  });

  describe('sendBountyAlert', () => {
    test('sends notification with correct title for multiple opportunities', async () => {
      const opportunities = [
        { title: 'Bug Bounty 1', reward: '$500', platform: 'HackerOne' },
        { title: 'Bug Bounty 2', reward: '$1000', platform: 'Bugcrowd' }
      ];

      const result = await service.sendBountyAlert(2, opportunities);

      expect(result.success).toBe(true);
      expect(result.notification.title).toBe('🎯 Bounty Alert: 2 New Opportunities found');
      expect(result.notification.count).toBe(2);
    });

    test('sends notification with correct title for single opportunity', async () => {
      const opportunities = [
        { title: 'Bug Bounty 1', reward: '$500', platform: 'HackerOne' }
      ];

      const result = await service.sendBountyAlert(1, opportunities);

      expect(result.success).toBe(true);
      expect(result.notification.title).toBe('🎯 Bounty Alert: 1 New Opportunity found');
    });

    test('handles zero opportunities', async () => {
      const result = await service.sendBountyAlert(0, []);

      expect(result.success).toBe(false);
      expect(result.message).toBe('No opportunities to notify');
    });

    test('includes timestamp in notification', async () => {
      const result = await service.sendBountyAlert(1, [{ title: 'Test' }]);

      expect(result.notification.timestamp).toBeDefined();
      expect(new Date(result.notification.timestamp)).toBeInstanceOf(Date);
    });
  });

  describe('formatNotificationMessage', () => {
    test('formats message with opportunity details', () => {
      const opportunities = [
        { title: 'Bug Bounty 1', reward: '$500', platform: 'HackerOne' },
        { title: 'Bug Bounty 2', reward: '$1000', platform: 'Bugcrowd' }
      ];

      const message = service.formatNotificationMessage(opportunities);

      expect(message).toContain('Bug Bounty 1');
      expect(message).toContain('$500');
      expect(message).toContain('HackerOne');
      expect(message).toContain('Bug Bounty 2');
    });

    test('limits preview to 5 opportunities', () => {
      const opportunities = Array.from({ length: 10 }, (_, i) => ({
        title: `Bounty ${i + 1}`,
        reward: `$${(i + 1) * 100}`
      }));

      const message = service.formatNotificationMessage(opportunities);

      expect(message).toContain('Bounty 1');
      expect(message).toContain('Bounty 5');
      expect(message).toContain('...and 5 more!');
      expect(message).not.toContain('Bounty 6');
    });

    test('handles empty opportunities array', () => {
      const message = service.formatNotificationMessage([]);

      expect(message).toBe('New bounty opportunities are available!');
    });

    test('handles opportunities without optional fields', () => {
      const opportunities = [
        { title: 'Basic Bounty' }
      ];

      const message = service.formatNotificationMessage(opportunities);

      expect(message).toContain('Basic Bounty');
      expect(message).not.toContain('undefined');
    });
  });
});
