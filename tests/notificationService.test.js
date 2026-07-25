const { sendBountyAlert } = require('../src/services/notificationService');

describe('sendBountyAlert', () => {
  let consoleLogSpy;
  let consoleErrorSpy;

  beforeEach(() => {
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
  });

  test('should send alert for 15 opportunities', async () => {
    const opportunities = Array(15).fill(null).map((_, i) => ({
      title: `Bounty ${i + 1}`,
      reward: `$${(i + 1) * 100}`
    }));

    const result = await sendBountyAlert(15, opportunities);

    expect(result.success).toBe(true);
    expect(result.title).toBe('🎯 Bounty Alert: 15 New Opportunities found');
    expect(result.count).toBe(15);
    expect(consoleLogSpy).toHaveBeenCalledWith('🎯 Bounty Alert: 15 New Opportunities found');
  });

  test('should handle single opportunity', async () => {
    const opportunities = [{ title: 'Test Bounty', reward: '$500' }];
    const result = await sendBountyAlert(1, opportunities);

    expect(result.success).toBe(true);
    expect(result.title).toBe('🎯 Bounty Alert: 1 New Opportunity found');
  });

  test('should handle zero opportunities', async () => {
    const result = await sendBountyAlert(0, []);

    expect(result).toBeUndefined();
    expect(consoleLogSpy).toHaveBeenCalledWith('No new opportunities to notify about');
  });

  test('should handle empty opportunities array', async () => {
    const result = await sendBountyAlert(5, []);

    expect(result.success).toBe(true);
    expect(result.count).toBe(5);
  });

  test('should handle opportunities without title', async () => {
    const opportunities = [{ name: 'Test', reward: '$100' }];
    const result = await sendBountyAlert(1, opportunities);

    expect(result.success).toBe(true);
  });
});
