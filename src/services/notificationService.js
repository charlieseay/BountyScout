const { formatBountyNotification } = require('../utils/notificationFormatter');

/**
 * Sends notifications about new bounty opportunities
 * @param {number} count - Number of new opportunities
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Promise<void>}
 */
async function sendBountyNotification(count, opportunities = []) {
  try {
    if (!count || count === 0) {
      console.log('No new opportunities to notify about');
      return;
    }

    const message = formatBountyNotification(count);
    
    // Log the notification
    console.log(message);
    
    // Send notification through configured channels
    await notifyChannels(message, opportunities);
    
  } catch (error) {
    console.error('Error sending bounty notification:', error);
    throw error;
  }
}

/**
 * Notifies all configured channels
 * @param {string} message - Notification message
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Promise<void>}
 */
async function notifyChannels(message, opportunities) {
  const notifications = [];
  
  // Add notification methods as needed
  // Example: Slack, Discord, Email, etc.
  
  if (process.env.SLACK_WEBHOOK_URL) {
    notifications.push(sendSlackNotification(message, opportunities));
  }
  
  if (process.env.DISCORD_WEBHOOK_URL) {
    notifications.push(sendDiscordNotification(message, opportunities));
  }
  
  if (process.env.EMAIL_ENABLED === 'true') {
    notifications.push(sendEmailNotification(message, opportunities));
  }
  
  await Promise.allSettled(notifications);
}

/**
 * Sends notification to Slack
 * @param {string} message - Notification message
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Promise<void>}
 */
async function sendSlackNotification(message, opportunities) {
  // Implementation for Slack notifications
  console.log('Slack notification:', message);
}

/**
 * Sends notification to Discord
 * @param {string} message - Notification message
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Promise<void>}
 */
async function sendDiscordNotification(message, opportunities) {
  // Implementation for Discord notifications
  console.log('Discord notification:', message);
}

/**
 * Sends email notification
 * @param {string} message - Notification message
 * @param {Array} opportunities - Array of opportunity objects
 * @returns {Promise<void>}
 */
async function sendEmailNotification(message, opportunities) {
  // Implementation for email notifications
  console.log('Email notification:', message);
}

module.exports = {
  sendBountyNotification,
  notifyChannels
};
