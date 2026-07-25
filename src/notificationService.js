const axios = require('axios');

class NotificationService {
  constructor() {
    this.webhookUrl = process.env.NOTIFICATION_WEBHOOK;
  }

  async notify(bounties) {
    if (!bounties || bounties.length === 0) {
      return;
    }

    const count = bounties.length;
    const title = `🎯 Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found`;
    
    console.log(`📢 ${title}`);
    
    // Log to console
    this.logToConsole(bounties);
    
    // Send webhook notification if configured
    if (this.webhookUrl) {
      await this.sendWebhook(title, bounties);
    }
    
    // Create issue notification
    await this.createIssueNotification(title, bounties);
  }

  logToConsole(bounties) {
    console.log('\n' + '='.repeat(80));
    console.log('NEW BOUNTIES FOUND:');
    console.log('='.repeat(80));
    
    bounties.forEach((bounty, index) => {
      console.log(`\n${index + 1}. ${bounty.title}`);
      console.log(`   Source: ${bounty.source}`);
      console.log(`   URL: ${bounty.url}`);
      if (bounty.value) {
        console.log(`   Value: ${bounty.value} ${bounty.currency}`);
      }
      console.log(`   Repository: ${bounty.repository}`);
    });
    
    console.log('\n' + '='.repeat(80) + '\n');
  }

  async sendWebhook(title, bounties) {
    try {
      const message = this.formatWebhookMessage(title, bounties);
      
      await axios.post(this.webhookUrl, message, {
        headers: { 'Content-Type': 'application/json' },
        timeout: 5000
      });
      
      console.log('✓ Webhook notification sent');
    } catch (error) {
      console.error('✗ Failed to send webhook notification:', error.message);
    }
  }

  formatWebhookMessage(title, bounties) {
    // Support for Discord, Slack, and generic webhooks
    const fields = bounties.slice(0, 10).map(bounty => {
      let value = `[View Bounty](${bounty.url})\n`;
      value += `**Repository:** ${bounty.repository}\n`;
      if (bounty.value) {
        value += `**Value:** ${bounty.value} ${bounty.currency}\n`;
      }
      value += `**Source:** ${bounty.source}`;
      
      return {
        name: bounty.title.substring(0, 256),
        value: value.substring(0, 1024),
        inline: false
      };
    });

    // Discord format
    return {
      embeds: [{
        title: title,
        description: `Found ${bounties.length} new bounty opportunities!`,
        color: 0x00ff00,
        fields: fields,
        timestamp: new Date().toISOString(),
        footer: {
          text: 'Bounty Scout'
        }
      }]
    };
  }

  async createIssueNotification(title, bounties) {
    const fs = require('fs').promises;
    const path = require('path');
    
    try {
      const notificationsDir = path.join(process.cwd(), 'notifications');
      
      // Create notifications directory if it doesn't exist
      try {
        await fs.mkdir(notificationsDir, { recursive: true });
      } catch (error) {
        // Directory might already exist
      }
      
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = path.join(notificationsDir, `bounties-${timestamp}.json`);
      
      const notification = {
        title,
        timestamp: new Date().toISOString(),
        count: bounties.length,
        bounties: bounties.map(b => ({
          title: b.title,
          url: b.url,
          repository: b.repository,
          source: b.source,
          value: b.value,
          currency: b.currency,
          createdAt: b.createdAt
        }))
      };
      
      await fs.writeFile(filename, JSON.stringify(notification, null, 2));
      console.log(`✓ Notification saved to ${filename}`);
    } catch (error) {
      console.error('✗ Failed to save notification:', error.message);
    }
  }
}

module.exports = NotificationService;
