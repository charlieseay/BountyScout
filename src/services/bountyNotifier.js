/**
 * Bounty Notifier Service
 * Manages bounty notifications and alerts
 */

const { formatBountyNotification, sendNotification } = require('../utils/notificationHelper');

class BountyNotifier {
  constructor() {
    this.notificationQueue = [];
    this.isProcessing = false;
  }

  /**
   * Notify about new bounties
   * @param {Array} bounties - Array of new bounty objects
   * @returns {Promise<boolean>} - Success status
   */
  async notifyNewBounties(bounties) {
    try {
      if (!bounties || bounties.length === 0) {
        return false;
      }

      const notification = formatBountyNotification(bounties);
      if (!notification) {
        return false;
      }

      const count = bounties.length;
      const message = this.formatBountyMessage(bounties);

      // Send notification
      const success = await sendNotification(
        notification.title,
        message,
        {
          icon: '/assets/bounty-icon.png',
          tag: 'bounty-alert',
          requireInteraction: true,
          onClick: () => {
            window.focus();
            // Navigate to bounties page
            if (typeof window !== 'undefined') {
              window.location.href = '/bounties';
            }
          }
        }
      );

      if (success) {
        console.log(`Successfully notified about ${count} new ${count === 1 ? 'opportunity' : 'opportunities'}`);
      }

      return success;
    } catch (error) {
      console.error('Error notifying about new bounties:', error);
      return false;
    }
  }

  /**
   * Format bounty details into a message string
   * @param {Array} bounties - Array of bounty objects
   * @returns {string} - Formatted message
   */
  formatBountyMessage(bounties) {
    if (!bounties || bounties.length === 0) {
      return 'No bounties available';
    }

    if (bounties.length === 1) {
      const bounty = bounties[0];
      return `${bounty.title || 'New bounty'} - ${bounty.reward || 'Reward TBD'}`;
    }

    // For multiple bounties, show summary
    const totalReward = bounties.reduce((sum, b) => {
      const reward = parseFloat(b.reward) || 0;
      return sum + reward;
    }, 0);

    let message = `Found ${bounties.length} new opportunities`;
    if (totalReward > 0) {
      message += ` with total rewards up to $${totalReward.toLocaleString()}`;
    }

    return message;
  }

  /**
   * Add notification to queue
   * @param {Object} notification - Notification object
   */
  queueNotification(notification) {
    this.notificationQueue.push(notification);
    this.processQueue();
  }

  /**
   * Process notification queue
   */
  async processQueue() {
    if (this.isProcessing || this.notificationQueue.length === 0) {
      return;
    }

    this.isProcessing = true;

    while (this.notificationQueue.length > 0) {
      const notification = this.notificationQueue.shift();
      await this.notifyNewBounties(notification.bounties);
      // Add delay between notifications
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    this.isProcessing = false;
  }
}

module.exports = BountyNotifier;
