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
      { id: 1, title: 'Bug 1', platform: 'HackerOne', reward: '$500', url: 'https://example.com/1' },
      { id: 2, title: 'Bug 2', platform: 'Bugcrowd', reward: '$1000', url: 'https://example.com/2' }
    ];

    formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 2 New Opportunities found');

    const result = await sendBountyAlert(opportunities);

    expect(formatBountyAlertTitle).toHaveBeenCalledWith(2);
    expect(result.title).toBe('🎯 Bounty Alert: 2 New Opportunities found');
    expect(result.opportunities).toHaveLength(2);
  });

  test('should handle empty opportunities array', async () => {
    const opportunities = [];

    const result = await sendBountyAlert(opportunities);

    expect(result).toBeUndefined();
    expect(console.log).toHaveBeenCalledWith('No new opportunities to notify about');
  });

  test('should throw error for non-array input', async () => {
    await expect(sendBountyAlert('not an array')).rejects.toThrow('Opportunities must be an array');
  });

  test('should format single opportunity correctly', async () => {
    const opportunities = [
      { id: 1, title: 'Bug 1', platform: 'HackerOne', reward: '$500', url: 'https://example.com/1' }
    ];

    formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 1 New Opportunity found');

    const result = await sendBountyAlert(opportunities);

    expect(formatBountyAlertTitle).toHaveBeenCalledWith(1);
    expect(result.body).toContain('1 new bug bounty');
  });
});
