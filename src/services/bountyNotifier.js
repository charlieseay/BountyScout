/**
 * Bounty Notifier Service
 * Manages bounty notifications and alerts
 */

const { formatBountyNotification, sendNotification } = require('../utils/notificationHelper');

class BountyNotifier {
  constructor() {
    this.lastNotificationTime = null;
    this.notificationQueue = [];
  }

  /**
   * Process new bounties and send notifications
   * @param {Array} bounties - Array of new bounty objects
   * @returns {Promise<Object>} Notification result
   */
  async notifyNewBounties(bounties) {
    try {
      if (!bounties || bounties.length === 0) {
        console.log('No new bounties to notify');
        return null;
      }

      const notificationData = formatBountyNotification(bounties);
      
      if (!notificationData) {
        return null;
      }

      const result = await sendNotification(notificationData);
      this.lastNotificationTime = new Date();
      
      return result;
    } catch (error) {
      console.error('Error in notifyNewBounties:', error);
      throw error;
    }
  }

  /**
   * Get the last notification time
   * @returns {Date|null} Last notification timestamp
   */
  getLastNotificationTime() {
    return this.lastNotificationTime;
  }

  /**
   * Clear notification queue
   */
  clearQueue() {
    this.notificationQueue = [];
  }
}

module.exports = BountyNotifier;
