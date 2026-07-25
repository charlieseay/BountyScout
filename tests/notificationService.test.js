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

  test('should send alert for multiple opportunities', async () => {
    const opportunities = [
      { title: 'Bug Bounty 1', reward: '$500' },
      { title: 'Bug Bounty 2', reward: '$1000' }
    ];

    const result = await sendBountyAlert(2, opportunities);

    expect(result.success).toBe(true);
    expect(result.title).toBe('🎯 Bounty Alert: 2 New Opportunities found');
    expect(result.count).toBe(2);
    expect(consoleLogSpy).toHaveBeenCalledWith('🎯 Bounty Alert: 2 New Opportunities found');
  });

  test('should handle single opportunity', async () => {
    const opportunities = [
      { title: 'Bug Bounty 1', reward: '$500' }
    ];

    const result = await sendBountyAlert(1, opportunities);

    expect(result.success).toBe(true);
    expect(result.title).toBe('🎯 Bounty Alert: 1 New Opportunity found');
  });

  test('should handle zero opportunities gracefully', async () => {
    const result = await sendBountyAlert(0, []);

    expect(result).toBeUndefined();
    expect(consoleLogSpy).toHaveBeenCalledWith('No new opportunities to notify about');
  });

  test('should handle opportunities without all fields', async () => {
    const opportunities = [
      { name: 'Bounty without title' },
      { title: 'Bounty without reward' }
    ];

    const result = await sendBountyAlert(2, opportunities);

    expect(result.success).toBe(true);
    expect(consoleLogSpy).toHaveBeenCalled();
  });

  test('should handle empty opportunities array', async () => {
    const result = await sendBountyAlert(15, []);

    expect(result.success).toBe(true);
    expect(result.title).toBe('🎯 Bounty Alert: 15 New Opportunities found');
  });
});
