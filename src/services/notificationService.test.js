const NotificationService = require('./notificationService');

describe('NotificationService', () => {
  let service;

  beforeEach(() => {
    service = new NotificationService();
    // Suppress console logs during tests
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('sendBountyAlert', () => {
    test('sends alert with correct message for multiple opportunities', async () => {
      const result = await service.sendBountyAlert(12);
      
      expect(result.success).toBe(true);
      expect(result.message).toBe('🎯 Bounty Alert: 12 New Opportunities found');
      expect(result.count).toBe(12);
      expect(result.timestamp).toBeDefined();
    });

    test('sends alert with correct message for single opportunity', async () => {
      const result = await service.sendBountyAlert(1);
      
      expect(result.success).toBe(true);
      expect(result.message).toBe('🎯 Bounty Alert: 1 New Opportunity found');
      expect(result.count).toBe(1);
    });

    test('handles zero opportunities', async () => {
      const result = await service.sendBountyAlert(0);
      
      expect(result.success).toBe(true);
      expect(result.message).toBe('🎯 Bounty Alert: 0 New Opportunities found');
    });

    test('handles invalid input gracefully', async () => {
      const result = await service.sendBountyAlert('invalid');
      
      expect(result.success).toBe(false);
      expect(result.error).toBeDefined();
    });

    test('includes additional options in result', async () => {
      const options = { channel: 'email', priority: 'high' };
      const result = await service.sendBountyAlert(5, options);
      
      expect(result.success).toBe(true);
      expect(result.channel).toBe('email');
      expect(result.priority).toBe('high');
    });
  });

  describe('sendBatchAlerts', () => {
    test('sends multiple alerts successfully', async () => {
      const counts = [1, 5, 12];
      const results = await service.sendBatchAlerts(counts);
      
      expect(results).toHaveLength(3);
      expect(results[0].message).toBe('🎯 Bounty Alert: 1 New Opportunity found');
      expect(results[1].message).toBe('🎯 Bounty Alert: 5 New Opportunities found');
      expect(results[2].message).toBe('🎯 Bounty Alert: 12 New Opportunities found');
    });

    test('throws error for non-array input', async () => {
      await expect(service.sendBatchAlerts('not an array')).rejects.toThrow('Counts must be an array');
    });

    test('handles empty array', async () => {
      const results = await service.sendBatchAlerts([]);
      expect(results).toHaveLength(0);
    });
  });
});
