const NotificationService = require('./notificationService');

describe('NotificationService', () => {
  let service;

  beforeEach(() => {
    service = new NotificationService();
    // Mock console.log to avoid cluttering test output
    jest.spyOn(console, 'log').mockImplementation();
    jest.spyOn(console, 'error').mockImplementation();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('sendBountyAlert', () => {
    test('sends alert with correct title for multiple opportunities', async () => {
      const result = await service.sendBountyAlert(15, []);
      
      expect(result.success).toBe(true);
      expect(result.notification.title).toBe('🎯 Bounty Alert: 15 New Opportunities found');
      expect(result.notification.count).toBe(15);
      expect(result.notification.type).toBe('bounty_alert');
    });

    test('sends alert with correct title for single opportunity', async () => {
      const result = await service.sendBountyAlert(1, []);
      
      expect(result.success).toBe(true);
      expect(result.notification.title).toBe('🎯 Bounty Alert: 1 New Opportunity found');
    });

    test('formats notification body with opportunity details', async () => {
      const opportunities = [
        { title: 'XSS Vulnerability', reward: '$500' },
        { title: 'SQL Injection', reward: '$1000' },
        { title: 'CSRF Bug', reward: '$300' }
      ];

      const result = await service.sendBountyAlert(3, opportunities);
      
      expect(result.success).toBe(true);
      expect(result.notification.body).toContain('XSS Vulnerability');
      expect(result.notification.body).toContain('$500');
    });

    test('handles more than 3 opportunities with preview', async () => {
      const opportunities = [
        { title: 'Bug 1', reward: '$100' },
        { title: 'Bug 2', reward: '$200' },
        { title: 'Bug 3', reward: '$300' },
        { title: 'Bug 4', reward: '$400' },
        { title: 'Bug 5', reward: '$500' }
      ];

      const result = await service.sendBountyAlert(5, opportunities);
      
      expect(result.success).toBe(true);
      expect(result.notification.body).toContain('...and 2 more');
    });

    test('handles zero opportunities', async () => {
      const result = await service.sendBountyAlert(0, []);
      
      expect(result.success).toBe(true);
      expect(result.notification.body).toBe('No new opportunities at this time.');
    });

    test('handles invalid opportunity count', async () => {
      const result = await service.sendBountyAlert(-1, []);
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid opportunity count');
    });

    test('handles non-array opportunities parameter', async () => {
      const result = await service.sendBountyAlert(5, 'not an array');
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('Opportunities must be an array');
    });

    test('includes timestamp in notification', async () => {
      const result = await service.sendBountyAlert(10, []);
      
      expect(result.success).toBe(true);
      expect(result.notification.timestamp).toBeDefined();
      expect(new Date(result.notification.timestamp)).toBeInstanceOf(Date);
    });

    test('merges custom options into notification', async () => {
      const options = {
        priority: 'high',
        channel: 'slack'
      };

      const result = await service.sendBountyAlert(5, [], options);
      
      expect(result.success).toBe(true);
      expect(result.notification.priority).toBe('high');
      expect(result.notification.channel).toBe('slack');
    });
  });
});
