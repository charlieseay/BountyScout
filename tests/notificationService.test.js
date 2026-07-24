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
      { id: 1, title: 'Bug Bounty 1' },
      { id: 2, title: 'Bug Bounty 2' }
    ];
    
    const result = await sendBountyAlert(12, opportunities);
    
    expect(result.success).toBe(true);
    expect(result.title).toBe('🎯 Bounty Alert: 12 New Opportunities found');
    expect(result.count).toBe(12);
    expect(result.opportunities).toEqual(opportunities);
    expect(consoleLogSpy).toHaveBeenCalledWith('🎯 Bounty Alert: 12 New Opportunities found');
  });

  test('should send alert for single opportunity', async () => {
    const result = await sendBountyAlert(1, []);
    
    expect(result.success).toBe(true);
    expect(result.title).toBe('🎯 Bounty Alert: 1 New Opportunity found');
    expect(consoleLogSpy).toHaveBeenCalledWith('🎯 Bounty Alert: 1 New Opportunity found');
  });

  test('should handle zero opportunities gracefully', async () => {
    const result = await sendBountyAlert(0);
    
    expect(result).toBeUndefined();
    expect(consoleLogSpy).toHaveBeenCalledWith('No new opportunities to notify about');
  });

  test('should handle null count gracefully', async () => {
    const result = await sendBountyAlert(null);
    
    expect(result).toBeUndefined();
    expect(consoleLogSpy).toHaveBeenCalledWith('No new opportunities to notify about');
  });

  test('should handle undefined count gracefully', async () => {
    const result = await sendBountyAlert(undefined);
    
    expect(result).toBeUndefined();
    expect(consoleLogSpy).toHaveBeenCalledWith('No new opportunities to notify about');
  });
});
