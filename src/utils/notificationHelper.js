/**
 * Notification Helper Utility
 * Handles formatting and sending notifications for bounty alerts
 */

const NOTIFICATION_TYPES = {
  BOUNTY_ALERT: 'bounty_alert',
  ERROR: 'error',
  INFO: 'info'
};

/**
 * Formats the notification title with proper grammar
 * @param {number} count - Number of opportunities found
 * @returns {string} - Formatted notification title
 */
function formatNotificationTitle(count) {
  if (!count || typeof count !== 'number' || count < 0) {
    return '🎯 Bounty Alert: New Opportunities Found';
  }
  
  const opportunityWord = count === 1 ? 'Opportunity' : 'Opportunities';
  return `🎯 Bounty Alert: ${count} New ${opportunityWord} Found`;
}

/**
 * Validates notification data
 * @param {Object} data - Notification data
 * @returns {boolean} - Whether the data is valid
 */
function validateNotificationData(data) {
  if (!data || typeof data !== 'object') {
    return false;
  }
  
  return true;
}

/**
 * Creates a notification object
 * @param {number} count - Number of opportunities
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Object} - Notification object
 */
function createBountyNotification(count, opportunities = []) {
  const title = formatNotificationTitle(count);
  
  return {
    type: NOTIFICATION_TYPES.BOUNTY_ALERT,
    title,
    count,
    opportunities,
    timestamp: new Date().toISOString()
  };
}

/**
 * Sends a notification (implementation depends on notification service)
 * @param {Object} notification - Notification object
 * @returns {Promise<boolean>} - Success status
 */
async function sendNotification(notification) {
  try {
    if (!validateNotificationData(notification)) {
      console.error('Invalid notification data');
      return false;
    }
    
    // Log notification for debugging
    console.log('Sending notification:', notification.title);
    
    // Implementation would depend on the notification service being used
    // (e.g., email, Slack, Discord, browser notifications, etc.)
    
    return true;
  } catch (error) {
    console.error('Error sending notification:', error);
    return false;
  }
}

module.exports = {
  NOTIFICATION_TYPES,
  formatNotificationTitle,
  validateNotificationData,
  createBountyNotification,
  sendNotification
};
