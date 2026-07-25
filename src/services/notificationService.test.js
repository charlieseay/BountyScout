const { sendBountyNotification } = require('./notificationService');

describe('sendBountyNotification', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation();
    jest.spyOn(console, 'error').mockImplementation();
  });

  afterEach(() => {
    console.log.mockRestore();
    console.error.mockRestore();
  });

  test('should send notification with correct format', async () => {
    const opportunities = [
      { id: '1', title: 'Bug Bounty 1', url: 'https://example.com/1', platform: 'HackerOne', reward: '$500' },
      { id: '2', title: 'Bug Bounty 2', url: 'https://example.com/2', platform: 'Bugcrowd', reward: '$1000' },
      { id: '3', title: 'Bug Bounty 3', url: 'https://example.com/3', platform: 'Intigriti', reward: '$750' }
    ];

    const result = await sendBountyNotification(3, opportunities);

    expect(result.success).toBe(true);
    expect(result.notification.title).toBe('🎯 Bounty Alert: 3 New Opportunities found');
    expect(result.notification.count).toBe(3);
    expect(result.notification.opportunities).toHaveLength(3);
  });

  test('should handle empty opportunities array', async () => {
    const result = await sendBountyNotification(0, []);

    expect(result.success).toBe(true);
    expect(result.notification.title).toBe('🎯 Bounty Alert: No new opportunities found');
    expect(result.notification.opportunities).toHaveLength(0);
  });

  test('should handle single opportunity', async () => {
    const opportunities = [
      { id: '1', title: 'Bug Bounty 1', url: 'https://example.com/1', platform: 'HackerOne', reward: '$500' }
    ];

    const result = await sendBountyNotification(1, opportunities);

    expect(result.success).toBe(true);
    expect(result.notification.title).toBe('🎯 Bounty Alert: 1 New Opportunity found');
  });

  test('should sanitize opportunity data', async () => {
    const opportunities = [
      { id: '1' }, // Missing fields
      { title: 'Incomplete' } // Missing other fields
    ];

    const result = await sendBountyNotification(2, opportunities);

    expect(result.success).toBe(true);
    expect(result.notification.opportunities[0].title).toBe('Untitled');
    expect(result.notification.opportunities[0].url).toBe('');
    expect(result.notification.opportunities[0].platform).toBe('Unknown');
    expect(result.notification.opportunities[0].reward).toBe('Not specified');
  });
});
