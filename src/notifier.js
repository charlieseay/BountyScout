const axios = require('axios');

class Notifier {
  constructor() {
    this.telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;
    this.telegramChatId = process.env.TELEGRAM_CHAT_ID;
    this.discordWebhookUrl = process.env.DISCORD_WEBHOOK_URL;
  }

  async notify(bounties) {
    const count = bounties.length;
    const title = `🎯 Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found`;

    const notifications = [];

    if (this.telegramBotToken && this.telegramChatId) {
      notifications.push(this.sendTelegramNotification(title, bounties));
    }

    if (this.discordWebhookUrl) {
      notifications.push(this.sendDiscordNotification(title, bounties));
    }

    if (notifications.length === 0) {
      console.log('⚠️  No notification channels configured');
      console.log('📋 New bounties:');
      bounties.forEach(bounty => {
        console.log(`  - ${bounty.title}`);
        console.log(`    ${bounty.url}`);
      });
      return;
    }

    await Promise.allSettled(notifications);
  }

  async sendTelegramNotification(title, bounties) {
    try {
      let message = `*${this.escapeMarkdown(title)}*\n\n`;
      
      bounties.slice(0, 10).forEach((bounty, index) => {
        message += `${index + 1}\. *${this.escapeMarkdown(bounty.title)}*\n`;
        message += `   📦 ${this.escapeMarkdown(bounty.repository)}\n`;
        message += `   🔗 [View Issue](${bounty.url})\n\n`;
      });

      if (bounties.length > 10) {
        message += `_\.\.\. and ${bounties.length - 10} more opportunities_`;
      }

      const url = `https://api.telegram.org/bot${this.telegramBotToken}/sendMessage`;
      await axios.post(url, {
        chat_id: this.telegramChatId,
        text: message,
        parse_mode: 'MarkdownV2',
        disable_web_page_preview: true
      });

      console.log('✅ Telegram notification sent');
    } catch (error) {
      console.error('❌ Failed to send Telegram notification:', error.message);
    }
  }

  async sendDiscordNotification(title, bounties) {
    try {
      const embeds = bounties.slice(0, 10).map(bounty => ({
        title: bounty.title.substring(0, 256),
        url: bounty.url,
        color: 0x00ff00,
        fields: [
          {
            name: '📦 Repository',
            value: bounty.repository,
            inline: true
          },
          {
            name: '🏷️ Labels',
            value: bounty.labels.slice(0, 3).join(', ') || 'None',
            inline: true
          }
        ],
        timestamp: bounty.createdAt
      }));

      await axios.post(this.discordWebhookUrl, {
        content: title,
        embeds: embeds
      });

      if (bounties.length > 10) {
        await axios.post(this.discordWebhookUrl, {
          content: `... and ${bounties.length - 10} more opportunities!`
        });
      }

      console.log('✅ Discord notification sent');
    } catch (error) {
      console.error('❌ Failed to send Discord notification:', error.message);
    }
  }

  escapeMarkdown(text) {
    return text.replace(/([_*\[\]()~`>#+\-=|{}.!])/g, '\\$1');
  }
}

module.exports = Notifier;
