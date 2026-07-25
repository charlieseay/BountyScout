const { formatBountyAlertTitle } = require('../utils/notificationFormatter');

/**
 * Notification service for sending bounty alerts
 */
class NotificationService {
  /**
   * Sends a bounty alert notification
   * @param {number} opportunityCount - Number of new opportunities
   * @param {Array} opportunities - Array of opportunity objects
   * @returns {Promise<Object>} Notification result
   */
  async sendBountyAlert(opportunityCount, opportunities = []) {
    try {
      if (!opportunityCount || opportunityCount === 0) {
        console.log('No new opportunities to notify about');
        return { success: false, message: 'No opportunities to notify' };
      }

      const title = formatBountyAlertTitle(opportunityCount);
      const message = this.formatNotificationMessage(opportunities);

      // Send notification (implementation depends on notification method)
      const notification = {
        title,
        message,
        timestamp: new Date().toISOString(),
        count: opportunityCount,
        opportunities: opportunities.slice(0, 5) // Limit to first 5 for preview
      };

      console.log('Sending notification:', notification);
      
      // Here you would integrate with actual notification service
      // e.g., email, Slack, Discord, push notifications, etc.
      
      return {
        success: true,
        notification
      };
    } catch (error) {
      console.error('Error sending bounty alert:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Formats the notification message body
   * @param {Array} opportunities - Array of opportunity objects
   * @returns {string} Formatted message
   */
  formatNotificationMessage(opportunities) {
    if (!opportunities || opportunities.length === 0) {
      return 'New bounty opportunities are available!';
    }

    const preview = opportunities.slice(0, 5);
    let message = 'New bounty opportunities:\n\n';
    
    preview.forEach((opp, index) => {
      const title = opp.title || 'Untitled Opportunity';
      const reward = opp.reward ? ` - ${opp.reward}` : '';
      const platform = opp.platform ? ` (${opp.platform})` : '';
      message += `${index + 1}. ${title}${reward}${platform}\n`;
    });

    if (opportunities.length > 5) {
      message += `\n...and ${opportunities.length - 5} more!`;
    }

    return message;
  }
}

module.exports = NotificationService;
