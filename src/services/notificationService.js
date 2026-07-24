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
    
    const notification = {
      title,
      timestamp: new Date().toISOString(),
      count: opportunityCount,
      opportunities: opportunities.slice(0, 10) // Limit to first 10 for notification
    };

    console.log(`Notification: ${title}`);
    
    // Send notification through configured channels
    await notifyChannels(notification);
    
    return notification;
  } catch (error) {
    console.error('Error sending bounty alert:', error);
    throw error;
  }
}

/**
 * Notifies all configured channels
 * @param {Object} notification - Notification object
 * @returns {Promise<void>}
 */
async function notifyChannels(notification) {
  const channels = [];
  
  // Add notification channels based on configuration
  if (process.env.ENABLE_CONSOLE_NOTIFICATIONS !== 'false') {
    channels.push(sendConsoleNotification(notification));
  }
  
  if (process.env.WEBHOOK_URL) {
    channels.push(sendWebhookNotification(notification));
  }
  
  if (process.env.EMAIL_ENABLED === 'true') {
    channels.push(sendEmailNotification(notification));
  }
  
  await Promise.allSettled(channels);
}

/**
 * Sends console notification
 * @param {Object} notification - Notification object
 */
function sendConsoleNotification(notification) {
  console.log('\n' + '='.repeat(50));
  console.log(notification.title);
  console.log('='.repeat(50));
  console.log(`Timestamp: ${notification.timestamp}`);
  console.log(`Total Opportunities: ${notification.count}`);
  
  if (notification.opportunities && notification.opportunities.length > 0) {
    console.log('\nTop Opportunities:');
    notification.opportunities.forEach((opp, index) => {
      console.log(`${index + 1}. ${opp.title || opp.name || 'Untitled'} - ${opp.reward || 'N/A'}`);
    });
  }
  
  console.log('='.repeat(50) + '\n');
  return Promise.resolve();
}

/**
 * Sends webhook notification
 * @param {Object} notification - Notification object
 * @returns {Promise<void>}
 */
async function sendWebhookNotification(notification) {
  try {
    const fetch = require('node-fetch');
    const webhookUrl = process.env.WEBHOOK_URL;
    
    const payload = {
      text: notification.title,
      timestamp: notification.timestamp,
      count: notification.count,
      opportunities: notification.opportunities
    };
    
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    
    if (!response.ok) {
      throw new Error(`Webhook notification failed: ${response.statusText}`);
    }
    
    console.log('Webhook notification sent successfully');
  } catch (error) {
    console.error('Error sending webhook notification:', error.message);
  }
}

/**
 * Sends email notification
 * @param {Object} notification - Notification object
 * @returns {Promise<void>}
 */
async function sendEmailNotification(notification) {
  try {
    // Placeholder for email notification implementation
    console.log('Email notification would be sent here');
    // Implement email sending logic based on your email service
  } catch (error) {
    console.error('Error sending email notification:', error.message);
  }
}

module.exports = {
  sendBountyAlert,
  notifyChannels,
  sendConsoleNotification,
  sendWebhookNotification,
  sendEmailNotification
};
