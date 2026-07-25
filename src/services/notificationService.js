/**
 * Notification Service
 * Handles sending notifications for bounty alerts
 */

const { formatBountyAlertTitle, createBountyNotification } = require('../utils/notificationHelper');

class NotificationService {
  constructor() {
    this.subscribers = [];
  }

  /**
   * Subscribe to notifications
   * @param {Function} callback - Callback function to handle notifications
   */
  subscribe(callback) {
    if (typeof callback !== 'function') {
      throw new Error('Callback must be a function');
    }
    this.subscribers.push(callback);
  }

  /**
   * Unsubscribe from notifications
   * @param {Function} callback - Callback function to remove
   */
  unsubscribe(callback) {
    this.subscribers = this.subscribers.filter(sub => sub !== callback);
  }

  /**
   * Send bounty alert notification
   * @param {number} count - Number of new opportunities
   * @param {Array} opportunities - Array of opportunity objects
   */
  async sendBountyAlert(count, opportunities = []) {
    try {
      const notification = createBountyNotification(count, opportunities);
      
      // Notify all subscribers
      const promises = this.subscribers.map(callback => {
        try {
          return Promise.resolve(callback(notification));
        } catch (error) {
          console.error('Error in notification subscriber:', error);
          return Promise.resolve();
        }
      });
      
      await Promise.allSettled(promises);
      
      return notification;
    } catch (error) {
      console.error('Error sending bounty alert:', error);
      throw error;
    }
  }

  /**
   * Send browser notification if supported
   * @param {Object} notification - Notification object
   */
  async sendBrowserNotification(notification) {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      console.warn('Browser notifications not supported');
      return;
    }

    try {
      if (Notification.permission === 'granted') {
        new Notification(notification.title, {
          body: `Found ${notification.count} new bounty ${notification.count === 1 ? 'opportunity' : 'opportunities'}`,
          icon: '/icon.png',
          badge: '/badge.png',
          tag: 'bounty-alert',
          requireInteraction: false
        });
      } else if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          await this.sendBrowserNotification(notification);
        }
      }
    } catch (error) {
      console.error('Error sending browser notification:', error);
    }
  }
}

module.exports = NotificationService;