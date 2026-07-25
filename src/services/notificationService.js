const { formatBountyAlertTitle } = require('../utils/notificationFormatter');

/**
 * Sends bounty alert notifications
 * @param {Array} opportunities - Array of new opportunities
 * @param {Object} options - Notification options
 */
async function sendBountyAlert(opportunities, options = {}) {
  try {
    if (!Array.isArray(opportunities)) {
      throw new Error('Opportunities must be an array');
    }

    const count = opportunities.length;
    
    if (count === 0) {
      console.log('No new opportunities to notify about');
      return;
    }

    const title = formatBountyAlertTitle(count);
    
    // Send notification based on configured channels
    const notification = {
      title,
      body: `Found ${count} new bug bounty ${count === 1 ? 'opportunity' : 'opportunities'}`,
      data: {
        opportunities,
        timestamp: new Date().toISOString()
      }
    };

    console.log(`Sending notification: ${title}`);
    
    // Add your notification logic here (email, Slack, Discord, etc.)
    if (options.onNotify && typeof options.onNotify === 'function') {
      await options.onNotify(notification);
    }

    return notification;
  } catch (error) {
    console.error('Error sending bounty alert:', error.message);
    throw error;
  }
}

module.exports = {
  sendBountyAlert
};
