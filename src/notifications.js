const axios = require('axios');

class NotificationService {
  constructor(config) {
    this.config = config;
    this.discordWebhook = process.env.DISCORD_WEBHOOK_URL;
    this.telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;
    this.telegramChatId = process.env.TELEGRAM_CHAT_ID;
  }

  async notify(bounties) {
    const promises = [];
    
    if (this.discordWebhook) {
      promises.push(this.sendDiscordNotification(bounties));
    }
    
    if (this.telegramBotToken && this.telegramChatId) {
      promises.push(this.sendTelegramNotification(bounties));
    }
    
    if (promises.length === 0) {
      console.log('⚠️ No notification channels configured');
      return;
    }
    
    await Promise.allSettled(promises);
  }

  async sendDiscordNotification(bounties) {
    try {
      const count = bounties.length;
      const title = `🎯 Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found`;
      
      const embeds = bounties.slice(0, 10).map(bounty => ({
        title: bounty.title,
        url: bounty.url,
        color: 0x00ff00,
        fields: [
          {
            name: 'Platform',
            value: bounty.platform,
            inline: true
          },
          {
            name: 'Repository',
            value: bounty.repository,
            inline: true
          },
          ...(bounty.value ? [{
            name: 'Value',
            value: bounty.value,
            inline: true
          }] : []),
          {
            name: 'Description',
            value: bounty.description.substring(0, 200) + (bounty.description.length > 200 ? '...' : ''),
            inline: false
          }
        ],
        timestamp: bounty.createdAt,
        footer: {
          text: 'Bounty Scout'
        }
      }));
      
      await axios.post(this.discordWebhook, {
        content: title,
        embeds: embeds
      });
      
      console.log('✅ Discord notification sent');
    } catch (error) {
      console.error('Error sending Discord notification:', error.message);
    }
  }

  async sendTelegramNotification(bounties) {
    try {
      const count = bounties.length;
      const title = `🎯 *Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found*\n\n`;
      
      let message = title;
      
      for (const bounty of bounties.slice(0, 10)) {
        message += `*${this.escapeMarkdown(bounty.title)}*\n`;
        message += `Platform: ${bounty.platform}\n`;
        message += `Repository: ${this.escapeMarkdown(bounty.repository)}\n`;
        if (bounty.value) {
          message += `Value: ${bounty.value}\n`;
        }
        message += `[View Bounty](${bounty.url})\n\n`;
      }
      
      if (bounties.length > 10) {
        message += `_...and ${bounties.length - 10} more bounties_`;
      }
      
      await axios.post(
        `https://api.telegram.org/bot${this.telegramBotToken}/sendMessage`,
        {
          chat_id: this.telegramChatId,
          text: message,
          parse_mode: 'Markdown',
          disable_web_page_preview: true
        }
      );
      
      console.log('✅ Telegram notification sent');
    } catch (error) {
      console.error('Error sending Telegram notification:', error.message);
    }
  }

  escapeMarkdown(text) {
    return text.replace(/[_*\[\]()~`>#+=|{}.!-]/g, '\\$&');
  }
}

module.exports = NotificationService;
