/**
 * Tests for Notification Service
 */

const NotificationService = require('../src/services/notificationService');

describe('NotificationService', () => {
  let service;

  beforeEach(() => {
    service = new NotificationService();
  });

  describe('subscribe', () => {
    test('should add subscriber', () => {
      const callback = jest.fn();
      service.subscribe(callback);
      expect(service.subscribers).toContain(callback);
    });

    test('should throw error for non-function callback', () => {
      expect(() => service.subscribe('not a function')).toThrow('Callback must be a function');
    });
  });

  describe('unsubscribe', () => {
    test('should remove subscriber', () => {
      const callback = jest.fn();
      service.subscribe(callback);
      service.unsubscribe(callback);
      expect(service.subscribers).not.toContain(callback);
    });

    test('should handle unsubscribing non-existent callback', () => {
      const callback = jest.fn();
      expect(() => service.unsubscribe(callback)).not.toThrow();
    });
  });

  describe('sendBountyAlert', () => {
    test('should notify all subscribers', async () => {
      const callback1 = jest.fn();
      const callback2 = jest.fn();
      
      service.subscribe(callback1);
      service.subscribe(callback2);
      
      const opportunities = [{ id: 1, title: 'Test Bounty' }];
      await service.sendBountyAlert(1, opportunities);
      
      expect(callback1).toHaveBeenCalledWith(
        expect.objectContaining({
          title: '🎯 Bounty Alert: 1 New Opportunity found',
          count: 1,
          opportunities
        })
      );
      expect(callback2).toHaveBeenCalledWith(
        expect.objectContaining({
          title: '🎯 Bounty Alert: 1 New Opportunity found',
          count: 1,
          opportunities
        })
      );
    });

    test('should handle subscriber errors gracefully', async () => {
      const errorCallback = jest.fn(() => {
        throw new Error('Subscriber error');
      });
      const successCallback = jest.fn();
      
      service.subscribe(errorCallback);
      service.subscribe(successCallback);
      
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
      
      await expect(service.sendBountyAlert(1, [])).resolves.not.toThrow();
      expect(successCallback).toHaveBeenCalled();
      
      consoleErrorSpy.mockRestore();
    });

    test('should return notification object', async () => {
      const result = await service.sendBountyAlert(3, []);
      
      expect(result).toHaveProperty('title');
      expect(result).toHaveProperty('count', 3);
      expect(result).toHaveProperty('opportunities');
      expect(result).toHaveProperty('timestamp');
    });

    test('should handle invalid count', async () => {
      await expect(service.sendBountyAlert(-1, [])).rejects.toThrow();
    });
  });

  describe('sendBrowserNotification', () => {
    test('should handle missing Notification API', async () => {
      const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();
      
      const notification = {
        title: '🎯 Bounty Alert: 1 New Opportunity found',
        count: 1,
        opportunities: []
      };
      
      await expect(service.sendBrowserNotification(notification)).resolves.not.toThrow();
      
      consoleWarnSpy.mockRestore();
    });
  });
});