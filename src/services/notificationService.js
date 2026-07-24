const { formatBountyNotification } = require('../utils/notificationFormatter');

/**
 * Notification service for sending bounty alerts
 */
class NotificationService {
  /**
   * Send a bounty alert notification
   * @param {number} opportunityCount - Number of new opportunities found
   * @param {Array} opportunities - Array of opportunity objects
   * @returns {Object} Notification result
   */
  async sendBountyAlert(opportunityCount, opportunities = []) {
    try {
      if (!opportunityCount || opportunityCount === 0) {
        console.log('No new opportunities to notify about');
        return { success: true, sent: false, reason: 'No opportunities' };
      }

      const title = formatBountyNotification(opportunityCount);
      const message = this.buildNotificationMessage(opportunities);

      // Send notification (implementation depends on notification method)
      await this.send({
        title,
        message,
        timestamp: new Date().toISOString(),
        count: opportunityCount
      });

      console.log(`Notification sent: ${title}`);
      return { success: true, sent: true, title };
    } catch (error) {
      console.error('Failed to send bounty alert:', error);
      return { success: false, sent: false, error: error.message };
    }
  }

  /**
   * Build detailed notification message
   * @param {Array} opportunities - Array of opportunity objects
   * @returns {string} Formatted message
   */
  buildNotificationMessage(opportunities) {
    if (!opportunities || opportunities.length === 0) {
      return 'New bounty opportunities are available!';
    }

    const preview = opportunities.slice(0, 3).map((opp, index) => {
      const title = opp.title || 'Untitled';
      const reward = opp.reward ? ` - ${opp.reward}` : '';
      return `${index + 1}. ${title}${reward}`;
    }).join('\n');

    const remaining = opportunities.length > 3 ? `\n...and ${opportunities.length - 3} more` : '';
    return `${preview}${remaining}`;
  }

  /**
   * Send notification (to be implemented based on notification channel)
   * @param {Object} notification - Notification object
   */
  async send(notification) {
    // This method should be implemented based on the notification channel
    // (e.g., email, Slack, Discord, push notification, etc.)
    console.log('Sending notification:', notification);
    return Promise.resolve();
  }
}

module.exports = NotificationService;
