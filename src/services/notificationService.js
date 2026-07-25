const { formatBountyNotification } = require('../utils/notificationFormatter');

/**
 * Sends bounty alert notifications
 * @param {number} opportunityCount - Number of new opportunities found
 * @param {Object} options - Additional notification options
 * @returns {Promise<Object>} Notification result
 */
async function sendBountyAlert(opportunityCount, options = {}) {
  try {
    if (opportunityCount <= 0) {
      console.log('No new opportunities to notify about');
      return { success: true, message: 'No notification needed' };
    }

    const message = formatBountyNotification(opportunityCount);
    
    // Log the notification
    console.log(message);
    
    // Send notification through configured channels
    const results = [];
    
    if (options.email) {
      results.push(await sendEmailNotification(message, options.email));
    }
    
    if (options.webhook) {
      results.push(await sendWebhookNotification(message, options.webhook));
    }
    
    if (options.slack) {
      results.push(await sendSlackNotification(message, options.slack));
    }
    
    return {
      success: true,
      message,
      count: opportunityCount,
      results
    };
  } catch (error) {
    console.error('Error sending bounty alert:', error);
    throw error;
  }
}

/**
 * Sends email notification
 * @param {string} message - Notification message
 * @param {string} email - Email address
 * @returns {Promise<Object>} Email result
 */
async function sendEmailNotification(message, email) {
  // Implementation would depend on email service being used
  return { channel: 'email', status: 'sent', recipient: email };
}

/**
 * Sends webhook notification
 * @param {string} message - Notification message
 * @param {string} webhookUrl - Webhook URL
 * @returns {Promise<Object>} Webhook result
 */
async function sendWebhookNotification(message, webhookUrl) {
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: message, timestamp: new Date().toISOString() })
    });
    
    return { 
      channel: 'webhook', 
      status: response.ok ? 'sent' : 'failed',
      statusCode: response.status 
    };
  } catch (error) {
    return { channel: 'webhook', status: 'error', error: error.message };
  }
}

/**
 * Sends Slack notification
 * @param {string} message - Notification message
 * @param {string} slackWebhook - Slack webhook URL
 * @returns {Promise<Object>} Slack result
 */
async function sendSlackNotification(message, slackWebhook) {
  try {
    const response = await fetch(slackWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: message })
    });
    
    return { 
      channel: 'slack', 
      status: response.ok ? 'sent' : 'failed',
      statusCode: response.status 
    };
  } catch (error) {
    return { channel: 'slack', status: 'error', error: error.message };
  }
}

module.exports = {
  sendBountyAlert,
  sendEmailNotification,
  sendWebhookNotification,
  sendSlackNotification
};
