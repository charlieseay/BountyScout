const NotificationService = require('../notificationService');

describe('NotificationService', () => {
  let service;
  let consoleLogSpy;
  let consoleErrorSpy;

  beforeEach(() => {
    service = new NotificationService();
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
  });

  describe('sendBountyAlert', () => {
    test('sends alert for single opportunity', async () => {
      const opportunities = [{ title: 'Test Bounty', platform: 'HackerOne', reward: '$500' }];
      const result = await service.sendBountyAlert(1, opportunities);

      expect(result.success).toBe(true);
      expect(result.notification.title).toBe('🎯 Bounty Alert: 1 New Opportunity found');
      expect(result.notification.count).toBe(1);
      expect(result.notification.opportunities).toHaveLength(1);
    });

    test('sends alert for multiple opportunities', async () => {
      const opportunities = Array(13).fill({ title: 'Test Bounty' });
      const result = await service.sendBountyAlert(13, opportunities);

      expect(result.success).toBe(true);
      expect(result.notification.title).toBe('🎯 Bounty Alert: 13 New Opportunities found');
      expect(result.notification.count).toBe(13);
    });

    test('limits opportunities in notification to 10', async () => {
      const opportunities = Array(20).fill({ title: 'Test Bounty' });
      const result = await service.sendBountyAlert(20, opportunities);

      expect(result.success).toBe(true);
      expect(result.notification.opportunities).toHaveLength(10);
      expect(result.notification.hasMore).toBe(true);
    });

    test('handles zero opportunities', async () => {
      const result = await service.sendBountyAlert(0, []);

      expect(result.success).toBe(true);
      expect(result.notification.title).toBe('🎯 Bounty Alert: No new opportunities found');
    });

    test('handles invalid count', async () => {
      const result = await service.sendBountyAlert(-1, []);

      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid opportunity count');
    });

    test('handles invalid opportunities array', async () => {
      const result = await service.sendBountyAlert(5, 'not an array');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Opportunities must be an array');
    });
  });

  describe('formatOpportunityDetails', () => {
    test('formats complete opportunity details', () => {
      const opportunity = {
        title: 'XSS Vulnerability',
        platform: 'Bugcrowd',
        reward: '$1000',
        url: 'https://example.com/bounty/123'
      };

      const formatted = service.formatOpportunityDetails(opportunity);
      expect(formatted).toContain('Title: XSS Vulnerability');
      expect(formatted).toContain('Platform: Bugcrowd');
      expect(formatted).toContain('Reward: $1000');
      expect(formatted).toContain('URL: https://example.com/bounty/123');
    });

    test('handles partial opportunity data', () => {
      const opportunity = { title: 'Test Bounty' };
      const formatted = service.formatOpportunityDetails(opportunity);
      expect(formatted).toBe('Title: Test Bounty');
    });

    test('handles invalid opportunity data', () => {
      expect(service.formatOpportunityDetails(null)).toBe('Invalid opportunity data');
      expect(service.formatOpportunityDetails('invalid')).toBe('Invalid opportunity data');
    });
  });
});
