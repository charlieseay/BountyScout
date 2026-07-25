const { formatBountyAlertTitle } = require('../utils/notificationFormatter');

/**
 * Sends bounty alert notifications
 * @param {Array} opportunities - Array of new opportunities
 * @param {Object} notificationConfig - Configuration for notifications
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
      body: `Found ${count} new bug ${count === 1 ? 'bounty' : 'bounties'} matching your criteria`,
      opportunities: opportunities.map(opp => ({
        id: opp.id,
        title: opp.title,
        platform: opp.platform,
        reward: opp.reward,
        url: opp.url
      })),
      timestamp: new Date().toISOString()
    };

    // Send notification based on configured channels
    if (notificationConfig.email) {
      await sendEmailNotification(notification, notificationConfig.email);
    }

    if (notificationConfig.webhook) {
      await sendWebhookNotification(notification, notificationConfig.webhook);
    }

    if (notificationConfig.slack) {
      await sendSlackNotification(notification, notificationConfig.slack);
    }

    console.log(`✅ ${title}`);
    return notification;
  } catch (error) {
    console.error('Error sending bounty alert:', error.message);
    throw error;
  }
}

/**
 * Sends email notification
 */
async function sendEmailNotification(notification, emailConfig) {
  // Implementation for email notifications
  console.log('Sending email notification:', notification.title);
}

/**
 * Sends webhook notification
 */
async function sendWebhookNotification(notification, webhookUrl) {
  const fetch = require('node-fetch');
  
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(notification)
    });

    if (!response.ok) {
      throw new Error(`Webhook request failed with status ${response.status}`);
    }
  } catch (error) {
    console.error('Error sending webhook notification:', error.message);
    throw error;
  }
}

/**
 * Sends Slack notification
 */
async function sendSlackNotification(notification, slackConfig) {
  const fetch = require('node-fetch');
  
  try {
    const slackMessage = {
      text: notification.title,
      blocks: [
        {
          type: 'header',
          text: {
            type: 'plain_text',
            text: notification.title,
            emoji: true
          }
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: notification.body
          }
        },
        {
          type: 'divider'
        }
      ]
    };

    // Add opportunity details
    notification.opportunities.slice(0, 5).forEach(opp => {
      slackMessage.blocks.push({
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*${opp.title}*\n${opp.platform} | Reward: ${opp.reward}\n<${opp.url}|View Opportunity>`
        }
      });
    });

    const response = await fetch(slackConfig.webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(slackMessage)
    });

    if (!response.ok) {
      throw new Error(`Slack notification failed with status ${response.status}`);
    }
  } catch (error) {
    console.error('Error sending Slack notification:', error.message);
    throw error;
  }
}

module.exports = {
  sendBountyAlert,
  sendEmailNotification,
  sendWebhookNotification,
  sendSlackNotification
};
