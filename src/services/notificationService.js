const { formatBountyNotification } = require('../utils/notificationFormatter');

/**
 * Sends a bounty notification
 * @param {number} count - Number of new opportunities
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Object} Notification result
 */
async function sendBountyNotification(count, opportunities = []) {
  try {
    const title = formatBountyNotification(count);
    
    const notification = {
      title,
      timestamp: new Date().toISOString(),
      count,
      opportunities: opportunities.map(opp => ({
        id: opp.id || '',
        title: opp.title || 'Untitled',
        url: opp.url || '',
        platform: opp.platform || 'Unknown',
        reward: opp.reward || 'Not specified'
      }))
    };

    // Log notification (can be extended to send to external services)
    console.log('📬 Notification:', notification.title);
    
    return {
      success: true,
      notification
    };
  } catch (error) {
    console.error('❌ Failed to send notification:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

module.exports = {
  sendBountyNotification
};
