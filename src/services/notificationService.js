const { formatBountyNotification } = require('../utils/notificationFormatter');

/**
 * Notification service for sending bounty alerts
 */
class NotificationService {
  /**
   * Send a bounty alert notification
   * @param {number} count - Number of new opportunities
   * @param {Object} options - Additional notification options
   * @returns {Promise<Object>} Notification result
   */
  async sendBountyAlert(count, options = {}) {
    try {
      const message = formatBountyNotification(count);
      
      // Log the notification
      console.log(`[NotificationService] ${message}`);
      
      // Return notification object
      return {
        success: true,
        message,
        count,
        timestamp: new Date().toISOString(),
        ...options
      };
    } catch (error) {
      console.error('[NotificationService] Error sending notification:', error);
      return {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }

  /**
   * Format and return notification message without sending
   * @param {number} count - Number of new opportunities
   * @returns {string} Formatted message
   */
  formatMessage(count) {
    return formatBountyNotification(count);
  }
}

module.exports = new NotificationService();
