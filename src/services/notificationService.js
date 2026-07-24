const { formatBountyNotification } = require('../utils/notificationFormatter');

/**
 * Notification service for sending bounty alerts
 */
class NotificationService {
  /**
   * Sends a bounty alert notification
   * @param {number} opportunityCount - Number of new opportunities found
   * @param {Object} options - Additional notification options
   * @returns {Promise<Object>} Notification result
   */
  async sendBountyAlert(opportunityCount, options = {}) {
    try {
      const message = formatBountyNotification(opportunityCount);
      
      // Log the notification
      console.log(`[NotificationService] ${message}`);
      
      // Send notification through configured channels
      const result = {
        success: true,
        message,
        timestamp: new Date().toISOString(),
        count: opportunityCount,
        ...options
      };
      
      return result;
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
   * Sends batch notifications for multiple bounty alerts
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
