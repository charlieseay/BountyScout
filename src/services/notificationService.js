const { formatBountyAlertTitle, validateOpportunityCount } = require('../utils/notificationFormatter');

/**
 * Sends bounty alert notifications
 * @param {number} opportunityCount - Number of new opportunities found
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Object} Notification result
 */
async function sendBountyAlert(opportunityCount, opportunities = []) {
  try {
    const validatedCount = validateOpportunityCount(opportunityCount);
    
    if (validatedCount === 0) {
      console.log('No new opportunities to notify about');
      return { success: true, sent: false, reason: 'No opportunities' };
    }
    
    const title = formatBountyAlertTitle(validatedCount);
    const message = formatNotificationMessage(validatedCount, opportunities);
    
    // Send notification through configured channels
    const result = await dispatchNotification({
      title,
      message,
      count: validatedCount,
      opportunities: opportunities.slice(0, 10) // Limit to first 10
    });
    
    return {
      success: true,
      sent: true,
      title,
      count: validatedCount
    };
  } catch (error) {
    console.error('Error sending bounty alert:', error);
    return {
      success: false,
      sent: false,
      error: error.message
    };
  }
}

/**
 * Formats the notification message body
 * @param {number} count - Number of opportunities
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {string} Formatted message
 */
function formatNotificationMessage(count, opportunities) {
  let message = `Found ${count} new bug bounty ${count === 1 ? 'opportunity' : 'opportunities'}!\n\n`;
  
  if (opportunities && opportunities.length > 0) {
    const displayCount = Math.min(opportunities.length, 5);
    message += 'Top opportunities:\n';
    
    for (let i = 0; i < displayCount; i++) {
      const opp = opportunities[i];
      message += `${i + 1}. ${opp.title || 'Untitled'}`;
      if (opp.reward) {
        message += ` - ${opp.reward}`;
      }
      message += '\n';
    }
    
    if (opportunities.length > displayCount) {
      message += `\n...and ${opportunities.length - displayCount} more`;
    }
  }
  
  return message;
}

/**
 * Dispatches notification to configured channels
 * @param {Object} notification - Notification data
 * @returns {Promise<Object>} Dispatch result
 */
async function dispatchNotification(notification) {
  // This would integrate with actual notification services
  // (Discord, Slack, Email, Push notifications, etc.)
  console.log('📬 Notification:', notification.title);
  console.log(notification.message);
  
  // Placeholder for actual notification dispatch logic
  return {
    dispatched: true,
    timestamp: new Date().toISOString()
  };
}

module.exports = {
  sendBountyAlert,
  formatNotificationMessage,
  dispatchNotification
};
