const { formatBountyAlertTitle } = require('../utils/notificationFormatter');

/**
 * Sends bounty alert notifications
 * @param {Array} opportunities - Array of new opportunities
 * @param {Object} notificationConfig - Notification configuration
 */
async function sendBountyAlert(opportunities, notificationConfig = {}) {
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
    
    // Prepare notification payload
    const notification = {
      title,
      body: `Found ${count} new bug ${count === 1 ? 'bounty' : 'bounties'} matching your criteria`,
      data: {
        opportunities,
        timestamp: new Date().toISOString(),
        count
      }
    };

    // Send notification based on configured channels
    if (notificationConfig.console !== false) {
      console.log(`\n${notification.title}`);
      console.log(notification.body);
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
