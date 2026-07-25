const { sendBountyAlert } = require('../src/services/notificationService');

describe('sendBountyAlert', () => {
  let consoleSpy;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, 'log').mockImplementation();
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  test('should send alert for 15 opportunities', async () => {
    const result = await sendBountyAlert(15);
    
    expect(result.success).toBe(true);
    expect(result.title).toBe('🎯 Bounty Alert: 15 New Opportunities found');
    expect(result.count).toBe(15);
    expect(consoleSpy).toHaveBeenCalledWith('🎯 Bounty Alert: 15 New Opportunities found');
  });

  test('should send alert with opportunity details', async () => {
    const opportunities = [
      { title: 'Bug Bounty 1', reward: '$500' },
      { title: 'Bug Bounty 2', reward: '$1000' }
    ];
    
    const result = await sendBountyAlert(2, opportunities);
    
    expect(result.success).toBe(true);
    expect(result.count).toBe(2);
    expect(consoleSpy).toHaveBeenCalledWith('🎯 Bounty Alert: 2 New Opportunities found');
    expect(consoleSpy).toHaveBeenCalledWith('Opportunity details:');
  });

  test('should handle 0 opportunities gracefully', async () => {
    const result = await sendBountyAlert(0);
    
    expect(result).toBeUndefined();
    expect(consoleSpy).toHaveBeenCalledWith('No new opportunities to notify about');
  });

  test('should handle null count gracefully', async () => {
    const result = await sendBountyAlert(null);
    
    expect(result).toBeUndefined();
    expect(consoleSpy).toHaveBeenCalledWith('No new opportunities to notify about');
  });

  test('should handle single opportunity correctly', async () => {
    const result = await sendBountyAlert(1);
    
    expect(result.success).toBe(true);
    expect(result.title).toBe('🎯 Bounty Alert: 1 New Opportunity found');
  });
});
