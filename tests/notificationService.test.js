const { sendBountyAlert } = require('../src/services/notificationService');

describe('sendBountyAlert', () => {
  const mockOpportunities = [
    {
      id: '1',
      title: 'XSS Vulnerability',
      platform: 'HackerOne',
      reward: '$500',
      url: 'https://example.com/bounty/1'
    },
    {
      id: '2',
      title: 'SQL Injection',
      platform: 'Bugcrowd',
      reward: '$1000',
      url: 'https://example.com/bounty/2'
    }
  ];

  beforeEach(() => {
    console.log = jest.fn();
    console.error = jest.fn();
  });

  test('should send notification for multiple opportunities', async () => {
    const result = await sendBountyAlert(mockOpportunities);
    
    expect(result.title).toBe('🎯 Bounty Alert: 2 New Opportunities found');
    expect(result.body).toBe('Found 2 new bug bounty opportunities');
    expect(result.data.opportunities).toHaveLength(2);
  });

  test('should send notification for single opportunity', async () => {
    const result = await sendBountyAlert([mockOpportunities[0]]);
    
    expect(result.title).toBe('🎯 Bounty Alert: 1 New Opportunity found');
    expect(result.body).toBe('Found 1 new bug bounty opportunity');
    expect(result.data.opportunities).toHaveLength(1);
  });

  test('should handle empty opportunities array', async () => {
    const result = await sendBountyAlert([]);
    
    expect(result).toBeUndefined();
    expect(console.log).toHaveBeenCalledWith('No new opportunities to notify about');
  });

  test('should throw error for non-array input', async () => {
    await expect(sendBountyAlert('not an array')).rejects.toThrow('Opportunities must be an array');
  });

  test('should include timestamp in notification', async () => {
    const result = await sendBountyAlert(mockOpportunities);
    
    expect(result.timestamp).toBeDefined();
    expect(new Date(result.timestamp)).toBeInstanceOf(Date);
  });

  test('should log to console by default', async () => {
    await sendBountyAlert(mockOpportunities);
    
    expect(console.log).toHaveBeenCalled();
  });

  test('should not log to console when disabled', async () => {
    await sendBountyAlert(mockOpportunities, { console: false });
    
    expect(console.log).not.toHaveBeenCalled();
  });
});
