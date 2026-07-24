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
        count,
        timestamp: new Date().toISOString()
      };
    }
  }

  /**
   * Send multiple bounty alerts in batch
   * @param {Array<number>} counts - Array of opportunity counts
   * @returns {Promise<Array<Object>>} Array of notification results
   */
  async sendBatchAlerts(counts) {
    if (!Array.isArray(counts)) {
      throw new Error('Counts must be an array');
    }

    const results = [];
    for (const count of counts) {
      const result = await this.sendBountyAlert(count);
      results.push(result);
    }
    
    return results;
  }
}

module.exports = NotificationService;
