const { formatBountyNotification } = require('../utils/notificationFormatter');

/**
 * Sends a bounty notification
 * @param {number} count - Number of new opportunities
 * @param {Object} options - Notification options
 * @returns {Promise<Object>} Notification result
 */
async function sendBountyNotification(count, options = {}) {
  try {
    const title = formatBountyNotification(count);
    
    const notification = {
      title,
      timestamp: new Date().toISOString(),
      count,
      ...options
    };

    // Log notification (can be extended to send to actual notification service)
    console.log('Sending notification:', notification);
    
    return {
      success: true,
      notification
    };
  } catch (error) {
    console.error('Failed to send notification:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

module.exports = {
  sendBountyNotification
};
