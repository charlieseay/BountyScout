const { sendBountyAlert, formatNotificationMessage } = require('../src/services/notificationService');

describe('notificationService', () => {
  describe('sendBountyAlert', () => {
    test('should send alert for valid opportunity count', async () => {
      const result = await sendBountyAlert(3, [
        { title: 'Bug 1', reward: '$500' },
        { title: 'Bug 2', reward: '$1000' },
        { title: 'Bug 3', reward: '$250' }
      ]);
      
      expect(result.success).toBe(true);
      expect(result.sent).toBe(true);
      expect(result.count).toBe(3);
      expect(result.title).toBe('🎯 Bounty Alert: 3 New Opportunities found');
    });
    
    test('should handle zero opportunities', async () => {
      const result = await sendBountyAlert(0, []);
      
      expect(result.success).toBe(true);
      expect(result.sent).toBe(false);
      expect(result.reason).toBe('No opportunities');
    });
    
    test('should handle invalid count gracefully', async () => {
      const result = await sendBountyAlert('invalid', []);
      
      expect(result.success).toBe(true);
      expect(result.sent).toBe(false);
    });
    
    test('should limit opportunities to 10', async () => {
      const opportunities = Array.from({ length: 20 }, (_, i) => ({
        title: `Bug ${i + 1}`,
        reward: '$100'
      }));
      
      const result = await sendBountyAlert(20, opportunities);
      
      expect(result.success).toBe(true);
      expect(result.sent).toBe(true);
    });
  });
  
  describe('formatNotificationMessage', () => {
    test('should format message for single opportunity', () => {
      const message = formatNotificationMessage(1, [
        { title: 'Critical XSS', reward: '$1000' }
      ]);
      
      expect(message).toContain('Found 1 new bug bounty opportunity');
      expect(message).toContain('Critical XSS');
      expect(message).toContain('$1000');
    });
    
    test('should format message for multiple opportunities', () => {
      const message = formatNotificationMessage(3, [
        { title: 'Bug 1', reward: '$500' },
        { title: 'Bug 2', reward: '$1000' },
        { title: 'Bug 3', reward: '$250' }
      ]);
      
      expect(message).toContain('Found 3 new bug bounty opportunities');
      expect(message).toContain('Bug 1');
      expect(message).toContain('Bug 2');
      expect(message).toContain('Bug 3');
    });
    
    test('should limit display to 5 opportunities', () => {
      const opportunities = Array.from({ length: 10 }, (_, i) => ({
        title: `Bug ${i + 1}`,
        reward: '$100'
      }));
      
      const message = formatNotificationMessage(10, opportunities);
      
      expect(message).toContain('Bug 1');
      expect(message).toContain('Bug 5');
      expect(message).toContain('...and 5 more');
    });
    
    test('should handle opportunities without rewards', () => {
      const message = formatNotificationMessage(1, [
        { title: 'Bug without reward' }
      ]);
      
      expect(message).toContain('Bug without reward');
    });
    
    test('should handle empty opportunities array', () => {
      const message = formatNotificationMessage(5, []);
      
      expect(message).toContain('Found 5 new bug bounty opportunities');
    });
  });
});
