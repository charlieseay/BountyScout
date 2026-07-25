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
      body: `Found ${count} new bug bounty ${count === 1 ? 'opportunity' : 'opportunities'}`,
      data: {
        opportunities: opportunities.map(opp => ({
          id: opp.id,
          title: opp.title,
          platform: opp.platform,
          reward: opp.reward,
          url: opp.url
        }))
      },
      timestamp: new Date().toISOString()
    };

    // Send notification based on configured channels
    if (notificationConfig.console !== false) {
      console.log(`\n${notification.title}`);
      console.log(`${notification.body}\n`);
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
