const { formatBountyNotification } = require('../utils/notificationFormatter');

/**
 * Sends bounty alert notifications
 * @param {number} count - Number of new opportunities
 * @param {Object} options - Notification options
 */
async function sendBountyAlert(count, options = {}) {
  try {
    if (count <= 0) {
      console.log('No new opportunities to notify about');
      return;
    }

    const message = formatBountyNotification(count);
    
    // Log the notification
    console.log(message);
    
    // Send notification through configured channels
    if (options.channels) {
      for (const channel of options.channels) {
        await channel.send(message);
      }
    }
    
    return message;
  } catch (error) {
    console.error('Error sending bounty alert:', error);
    throw error;
  }
}

module.exports = { sendBountyAlert };
