const { sendBountyAlert } = require('../src/services/notificationService');
const { formatBountyNotification } = require('../src/utils/notificationFormatter');

jest.mock('../src/utils/notificationFormatter');

describe('sendBountyAlert', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    console.log = jest.fn();
    console.error = jest.fn();
  });

  test('sends alert for positive opportunity count', async () => {
    formatBountyNotification.mockReturnValue('🎯 Bounty Alert: 15 New Opportunities found');
    
    const result = await sendBountyAlert(15);
    
    expect(result.success).toBe(true);
    expect(result.count).toBe(15);
    expect(formatBountyNotification).toHaveBeenCalledWith(15);
  });

  test('handles zero opportunities gracefully', async () => {
    const result = await sendBountyAlert(0);
    
    expect(result.success).toBe(true);
    expect(result.message).toBe('No notification needed');
    expect(formatBountyNotification).not.toHaveBeenCalled();
  });

  test('handles negative opportunities gracefully', async () => {
    const result = await sendBountyAlert(-5);
    
    expect(result.success).toBe(true);
    expect(result.message).toBe('No notification needed');
  });

  test('sends notifications to multiple channels', async () => {
    formatBountyNotification.mockReturnValue('🎯 Bounty Alert: 10 New Opportunities found');
    
    const options = {
      email: 'test@example.com',
      webhook: 'https://example.com/webhook'
    };
    
    const result = await sendBountyAlert(10, options);
    
    expect(result.success).toBe(true);
    expect(result.results).toHaveLength(2);
  });
});
