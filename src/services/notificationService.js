const { formatBountyNotification } = require('../utils/notificationFormatter');

/**
 * Notification service for sending bounty alerts
 */
class NotificationService {
  /**
   * Sends a bounty alert notification
   * @param {number} count - Number of new opportunities
   * @param {Object} options - Additional notification options
   * @returns {Promise<Object>} Notification result
   */
  async sendBountyAlert(count, options = {}) {
    try {
      const message = formatBountyNotification(count);
      
      // Log the notification
      console.log(`[NotificationService] ${message}`);
      
      // Return notification details
      return {
        success: true,
        message,
        count,
        timestamp: new Date().toISOString(),
        ...options
      };
    } catch (error) {
      console.error('[NotificationService] Error sending bounty alert:', error);
      return {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }

  /**
   * Formats and returns a bounty alert message without sending
   * @param {number} count - Number of new opportunities
   * @returns {string} Formatted message
   */
  formatAlert(count) {
    return formatBountyNotification(count);
  }
}

module.exports = NotificationService;
