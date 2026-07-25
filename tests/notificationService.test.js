const { sendBountyAlert } = require('../src/services/notificationService');
const { formatBountyAlertTitle } = require('../src/utils/notificationFormatter');

jest.mock('../src/utils/notificationFormatter');

describe('sendBountyAlert', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    console.log = jest.fn();
    console.error = jest.fn();
  });

  test('should send notification for new opportunities', async () => {
    formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 15 New Opportunities found');
    
    const opportunities = Array(15).fill({ title: 'Test Bounty', reward: '$100' });
    const result = await sendBountyAlert(15, opportunities);
    
    expect(formatBountyAlertTitle).toHaveBeenCalledWith(15);
    expect(result).toBeDefined();
    expect(result.count).toBe(15);
    expect(result.title).toBe('🎯 Bounty Alert: 15 New Opportunities found');
  });

  test('should handle zero opportunities gracefully', async () => {
    await sendBountyAlert(0, []);
    
    expect(console.log).toHaveBeenCalledWith('No new opportunities to notify about');
    expect(formatBountyAlertTitle).not.toHaveBeenCalled();
  });

  test('should limit opportunities in notification to 10', async () => {
    formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 20 New Opportunities found');
    
    const opportunities = Array(20).fill({ title: 'Test Bounty' });
    const result = await sendBountyAlert(20, opportunities);
    
    expect(result.opportunities.length).toBe(10);
  });

  test('should handle errors gracefully', async () => {
    formatBountyAlertTitle.mockImplementation(() => {
      throw new Error('Formatting error');
    });
    
    await expect(sendBountyAlert(15, [])).rejects.toThrow('Formatting error');
    expect(console.error).toHaveBeenCalled();
  });
});
