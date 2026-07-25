const { formatBountyAlertTitle } = require('../utils/notificationFormatter');

/**
 * Notification service for sending bounty alerts
 */
class NotificationService {
  /**
   * Sends a bounty alert notification
   * @param {number} opportunityCount - Number of new opportunities
   * @param {Array} opportunities - Array of opportunity objects
   * @param {Object} options - Notification options
   * @returns {Promise<Object>} Notification result
   */
  async sendBountyAlert(opportunityCount, opportunities = [], options = {}) {
    try {
      if (typeof opportunityCount !== 'number' || opportunityCount < 0) {
        throw new Error('Invalid opportunity count');
      }

      if (!Array.isArray(opportunities)) {
        throw new Error('Opportunities must be an array');
      }

      const title = formatBountyAlertTitle(opportunityCount);
      
      const notification = {
        title,
        body: this._formatNotificationBody(opportunities, opportunityCount),
        timestamp: new Date().toISOString(),
        type: 'bounty_alert',
        count: opportunityCount,
        ...options
      };

      // Send notification through configured channels
      await this._sendNotification(notification);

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
   * Formats the notification body
   * @private
   */
  _formatNotificationBody(opportunities, count) {
    if (count === 0) {
      return 'No new opportunities at this time.';
    }

    if (opportunities.length === 0) {
      return `${count} new bug bounty ${count === 1 ? 'opportunity' : 'opportunities'} found. Check the dashboard for details.`;
    }

    const preview = opportunities.slice(0, 3).map(opp => {
      return `• ${opp.title || opp.name || 'Untitled'} - ${opp.reward || 'Reward TBD'}`;
    }).join('\n');

    const moreText = opportunities.length > 3 ? `\n...and ${opportunities.length - 3} more` : '';
    
    return `${preview}${moreText}`;
  }

  /**
   * Sends notification through configured channels
   * @private
   */
  async _sendNotification(notification) {
    // Implementation depends on notification channels (email, Slack, Discord, etc.)
    // This is a placeholder that logs the notification
    console.log('Sending notification:', notification);
    
    // In production, this would integrate with actual notification services
    // Example: await emailService.send(notification);
    // Example: await slackService.send(notification);
    
    return Promise.resolve();
  }
}

module.exports = NotificationService;
