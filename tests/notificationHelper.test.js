/**
 * Tests for Notification Helper
 */

const {
  formatNotificationTitle,
  formatNotificationMessage,
  createBountyNotification,
  isValidBounty,
  filterValidBounties
} = require('../src/utils/notificationHelper');

describe('Notification Helper', () => {
  describe('formatNotificationTitle', () => {
    test('should format title correctly for 1 opportunity', () => {
      const title = formatNotificationTitle(1);
      expect(title).toBe('🎯 Bounty Alert: 1 New Opportunity Found');
    });
    
    test('should format title correctly for multiple opportunities', () => {
      const title = formatNotificationTitle(3);
      expect(title).toBe('🎯 Bounty Alert: 3 New Opportunities Found');
    });
    
    test('should format title correctly for 0 opportunities', () => {
      const title = formatNotificationTitle(0);
      expect(title).toBe('🎯 Bounty Alert: 0 New Opportunities Found');
    });
    
    test('should handle invalid input gracefully', () => {
      expect(formatNotificationTitle(null)).toBe('🎯 Bounty Alert: 0 New Opportunities Found');
      expect(formatNotificationTitle(undefined)).toBe('🎯 Bounty Alert: 0 New Opportunities Found');
      expect(formatNotificationTitle('invalid')).toBe('🎯 Bounty Alert: 0 New Opportunities Found');
    });
  });
  
  describe('formatNotificationMessage', () => {
    test('should format message with bounty details', () => {
      const bounties = [
        { title: 'Bug Bounty 1', reward: '$500', platform: 'HackerOne' },
        { title: 'Bug Bounty 2', reward: '$1000', platform: 'Bugcrowd' }
      ];
      
      const message = formatNotificationMessage(bounties);
      expect(message).toContain('Found 2 new opportunities');
      expect(message).toContain('Bug Bounty 1');
      expect(message).toContain('$500');
      expect(message).toContain('HackerOne');
    });
    
    test('should handle empty array', () => {
      const message = formatNotificationMessage([]);
      expect(message).toBe('No new bounties found.');
    });
    
    test('should handle invalid input', () => {
      expect(formatNotificationMessage(null)).toBe('No new bounties found.');
      expect(formatNotificationMessage(undefined)).toBe('No new bounties found.');
    });
  });
  
  describe('createBountyNotification', () => {
    test('should create complete notification object', () => {
      const bounties = [
        { title: 'Test Bounty', reward: '$100' }
      ];
      
      const notification = createBountyNotification(bounties);
      expect(notification).toHaveProperty('title');
      expect(notification).toHaveProperty('message');
      expect(notification).toHaveProperty('count');
      expect(notification).toHaveProperty('timestamp');
      expect(notification.count).toBe(1);
    });
  });
  
  describe('isValidBounty', () => {
    test('should validate bounty with title', () => {
      expect(isValidBounty({ title: 'Test' })).toBe(true);
    });
    
    test('should validate bounty with id', () => {
      expect(isValidBounty({ id: '123' })).toBe(true);
    });
    
    test('should reject invalid bounties', () => {
      expect(isValidBounty(null)).toBe(false);
      expect(isValidBounty(undefined)).toBe(false);
      expect(isValidBounty({})).toBe(false);
      expect(isValidBounty('string')).toBe(false);
    });
  });
  
  describe('filterValidBounties', () => {
    test('should filter out invalid bounties', () => {
      const bounties = [
        { title: 'Valid 1' },
        null,
        { title: 'Valid 2' },
        {},
        { id: '123' }
      ];
      
      const filtered = filterValidBounties(bounties);
      expect(filtered).toHaveLength(3);
    });
    
    test('should handle invalid input', () => {
      expect(filterValidBounties(null)).toEqual([]);
      expect(filterValidBounties(undefined)).toEqual([]);
    });
  });
});