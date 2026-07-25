const { sendBountyAlert } = require('../src/services/notificationService');
const { formatBountyAlertTitle } = require('../src/utils/notificationFormatter');

jest.mock('../src/utils/notificationFormatter');

describe('sendBountyAlert', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    console.log = jest.fn();
    console.error = jest.fn();
  });

  test('sends notification for multiple opportunities', async () => {
    const opportunities = [
      { id: 1, title: 'Bug 1' },
      { id: 2, title: 'Bug 2' },
      { id: 3, title: 'Bug 3' }
    ];

    formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 3 New Opportunities found');

    const mockOnNotify = jest.fn();
    const result = await sendBountyAlert(opportunities, { onNotify: mockOnNotify });

    expect(formatBountyAlertTitle).toHaveBeenCalledWith(3);
    expect(mockOnNotify).toHaveBeenCalled();
    expect(result.title).toBe('🎯 Bounty Alert: 3 New Opportunities found');
  });

  test('handles empty opportunities array', async () => {
    const result = await sendBountyAlert([]);
    expect(result).toBeUndefined();
    expect(console.log).toHaveBeenCalledWith('No new opportunities to notify about');
  });

  test('throws error for non-array input', async () => {
    await expect(sendBountyAlert('not an array')).rejects.toThrow('Opportunities must be an array');
  });

  test('includes timestamp in notification data', async () => {
    const opportunities = [{ id: 1, title: 'Bug 1' }];
    formatBountyAlertTitle.mockReturnValue('🎯 Bounty Alert: 1 New Opportunity found');

    const mockOnNotify = jest.fn();
    const result = await sendBountyAlert(opportunities, { onNotify: mockOnNotify });

    expect(result.data.timestamp).toBeDefined();
    expect(result.data.opportunities).toEqual(opportunities);
  });
});
