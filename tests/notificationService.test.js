const { sendBountyAlert } = require('../src/services/notificationService');
const { formatBountyAlertTitle } = require('../src/utils/notificationFormatter');

jest.mock('../src/utils/notificationFormatter');

describe('sendBountyAlert', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    console.log = jest.fn();
    console.error = jest.fn();
  });

  test('should send notification for multiple opportunities', async () => {
    const opportunities = [
      { id: 1, title: 'Bug 1', reward: 500 },
      { id: 2, title: 'Bug 2', reward: 1000 }
    ];
    
    formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 2 New Opportunities found');
    
    const result = await sendBountyAlert(opportunities);
    
    expect(formatBountyAlertTitle).toHaveBeenCalledWith(2);
    expect(result.title).toBe('🎯 Bounty Alert: 2 New Opportunities found');
    expect(result.data.count).toBe(2);
    expect(result.data.opportunities).toEqual(opportunities);
  });

  test('should handle empty opportunities array', async () => {
    const result = await sendBountyAlert([]);
    
    expect(result).toBeUndefined();
    expect(console.log).toHaveBeenCalledWith('No new opportunities to notify about');
  });

  test('should throw error for non-array input', async () => {
    await expect(sendBountyAlert('not an array')).rejects.toThrow('Opportunities must be an array');
  });

  test('should handle single opportunity correctly', async () => {
    const opportunities = [{ id: 1, title: 'Bug 1', reward: 500 }];
    
    formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 1 New Opportunity found');
    
    const result = await sendBountyAlert(opportunities);
    
    expect(result.body).toBe('Found 1 new bug bounty matching your criteria');
  });

  test('should include timestamp in notification data', async () => {
    const opportunities = [{ id: 1, title: 'Bug 1', reward: 500 }];
    
    formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 1 New Opportunity found');
    
    const result = await sendBountyAlert(opportunities);
    
    expect(result.data.timestamp).toBeDefined();
    expect(new Date(result.data.timestamp)).toBeInstanceOf(Date);
  });
});
