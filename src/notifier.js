const axios = require('axios');

class Notifier {
  constructor(config) {
    this.config = config;
    this.telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;
    this.telegramChatId = process.env.TELEGRAM_CHAT_ID;
    this.discordWebhookUrl = process.env.DISCORD_WEBHOOK_URL;
  }

  async notify(bounties) {
    const notifications = [];

    if (this.telegramBotToken && this.telegramChatId) {
      notifications.push(this.notifyTelegram(bounties));
    }

    if (this.discordWebhookUrl) {
      notifications.push(this.notifyDiscord(bounties));
    }

    if (notifications.length === 0) {
      console.log('⚠️  No notification channels configured');
      return;
    }

    await Promise.allSettled(notifications);
  }

  async notifyTelegram(bounties) {
    try {
      const message = this.formatTelegramMessage(bounties);
      
      await axios.post(
        `https://api.telegram.org/bot${this.telegramBotToken}/sendMessage`,
        {
          chat_id: this.telegramChatId,
          text: message,
          parse_mode: 'Markdown',
          disable_web_page_preview: false
        }
      );

      console.log('✅ Telegram notification sent');
    } catch (error) {
      console.error('❌ Failed to send Telegram notification:', error.message);
    }
  }

  formatTelegramMessage(bounties) {
    const count = bounties.length;
    const plural = count === 1 ? 'Opportunity' : 'Opportunities';
    let message = `🎯 *Bounty Alert: ${count} New ${plural} Found*\n\n`;

    bounties.slice(0, 10).forEach((bounty, index) => {
      message += `${index + 1}. *${this.escapeMarkdown(bounty.title)}*\n`;
      message += `   📦 Repository: \`${bounty.repository}\`\n`;
      message += `   💰 Amount: ${this.escapeMarkdown(bounty.bountyAmount)}\n`;
      message += `   🔗 [View Issue](${bounty.url})\n\n`;
    });

    if (bounties.length > 10) {
      message += `_...and ${bounties.length - 10} more bounties!_\n`;
    }

    return message;
  }

  async notifyDiscord(bounties) {
    try {
      const embed = this.formatDiscordEmbed(bounties);
      
      await axios.post(this.discordWebhookUrl, {
        content: `🎯 **Bounty Alert: ${bounties.length} New ${bounties.length === 1 ? 'Opportunity' : 'Opportunities'} Found**`,
        embeds: embed
      });

      console.log('✅ Discord notification sent');
    } catch (error) {
      console.error('❌ Failed to send Discord notification:', error.message);
    }
  }

  formatDiscordEmbed(bounties) {
    return bounties.slice(0, 10).map(bounty => ({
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
          name: '💰 Bounty Amount',
          value: bounty.bountyAmount,
          inline: true
        },
        {
          name: '🏷️ Labels',
          value: bounty.labels.slice(0, 3).join(', ') || 'None',
          inline: false
        }
      ],
      timestamp: bounty.createdAt
    }));
  }

  escapeMarkdown(text) {
    return text.replace(/([_*\[\]()~`>#+\-=|{}.!])/g, '\\$1');
  }
}

module.exports = Notifier;
