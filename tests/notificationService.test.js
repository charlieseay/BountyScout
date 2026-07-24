const { sendBountyAlert, sendConsoleNotification } = require('../src/services/notificationService');
const { formatBountyAlertTitle } = require('../src/utils/notificationFormatter');

jest.mock('../src/utils/notificationFormatter');

describe('notificationService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    console.log = jest.fn();
    console.error = jest.fn();
  });

  describe('sendBountyAlert', () => {
    test('should send notification for valid opportunity count', async () => {
      formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 14 New Opportunities found');
      
      const opportunities = [
        { title: 'Bug Bounty 1', reward: '$500' },
        { title: 'Bug Bounty 2', reward: '$1000' }
      ];
      
      const result = await sendBountyAlert(14, opportunities);
      
      expect(formatBountyAlertTitle).toHaveBeenCalledWith(14);
      expect(result).toBeDefined();
      expect(result.count).toBe(14);
      expect(result.title).toBe('🎯 Bounty Alert: 14 New Opportunities found');
    });

    test('should handle zero opportunities gracefully', async () => {
      const result = await sendBountyAlert(0, []);
      expect(result).toBeUndefined();
      expect(console.log).toHaveBeenCalledWith('No new opportunities to notify about');
    });

    test('should handle null opportunity count', async () => {
      const result = await sendBountyAlert(null, []);
      expect(result).toBeUndefined();
    });

    test('should limit opportunities to 10 in notification', async () => {
      formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 15 New Opportunities found');
      
      const opportunities = Array.from({ length: 15 }, (_, i) => ({
        title: `Bug Bounty ${i + 1}`,
        reward: `$${(i + 1) * 100}`
      }));
      
      const result = await sendBountyAlert(15, opportunities);
      
      expect(result.opportunities.length).toBe(10);
    });
  });

  describe('sendConsoleNotification', () => {
    test('should log notification to console', async () => {
      const notification = {
        title: '🎯 Bounty Alert: 14 New Opportunities found',
        timestamp: '2024-01-01T00:00:00.000Z',
        count: 14,
        opportunities: [
          { title: 'Bug Bounty 1', reward: '$500' },
          { title: 'Bug Bounty 2', reward: '$1000' }
        ]
      };
      
      await sendConsoleNotification(notification);
      
      expect(console.log).toHaveBeenCalled();
      expect(console.log).toHaveBeenCalledWith(expect.stringContaining('🎯 Bounty Alert: 14 New Opportunities found'));
    });

    test('should handle notification without opportunities', async () => {
      const notification = {
        title: '🎯 Bounty Alert: 0 New Opportunities found',
        timestamp: '2024-01-01T00:00:00.000Z',
        count: 0,
        opportunities: []
      };
      
      await sendConsoleNotification(notification);
      
      expect(console.log).toHaveBeenCalled();
    });
  });
});
