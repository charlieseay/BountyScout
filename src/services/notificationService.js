const { formatBountyAlertTitle } = require('../utils/notificationFormatter');

/**
 * Sends bounty alert notifications
 * @param {number} opportunityCount - Number of new opportunities
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Promise<void>}
 */
async function sendBountyAlert(opportunityCount, opportunities = []) {
  try {
    if (!opportunityCount || opportunityCount === 0) {
      console.log('No new opportunities to notify about');
      return;
    }

    const title = formatBountyAlertTitle(opportunityCount);
    
    // Prepare notification payload
    const notification = {
      title,
      timestamp: new Date().toISOString(),
      count: opportunityCount,
      opportunities: opportunities.slice(0, 10) // Limit to first 10 for notification
    };

    console.log(`Notification: ${title}`);
    
    // Send notification through configured channels
    await sendToConfiguredChannels(notification);
    
    return notification;
  } catch (error) {
    console.error('Error sending bounty alert:', error.message);
    throw error;
  }
}

/**
 * Sends notification to all configured channels
 * @param {Object} notification - Notification object
 * @returns {Promise<void>}
 */
async function sendToConfiguredChannels(notification) {
  const channels = [];
  
  // Add your notification channels here (email, Slack, Discord, etc.)
  // Example: if (process.env.SLACK_WEBHOOK_URL) channels.push(sendToSlack(notification));
  
  if (channels.length > 0) {
    await Promise.allSettled(channels);
  }
}

module.exports = {
  sendBountyAlert
};
