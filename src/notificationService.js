const axios = require('axios');

class NotificationService {
  constructor(config) {
    this.config = config;
  }

  async notify(bounties) {
    const promises = [];

    if (this.config.telegramBotToken && this.config.telegramChatId) {
      promises.push(this.sendTelegramNotification(bounties));
    }

    if (this.config.discordWebhookUrl) {
      promises.push(this.sendDiscordNotification(bounties));
    }

    if (promises.length === 0) {
      console.log('⚠️ No notification channels configured');
      return;
    }

    await Promise.allSettled(promises);
  }

  async sendTelegramNotification(bounties) {
    try {
      const count = bounties.length;
      const plural = count === 1 ? 'Opportunity' : 'Opportunities';
      let message = `🎯 *Bounty Alert: ${count} New ${plural} Found*\n\n`;

      for (const bounty of bounties.slice(0, 10)) {
        message += `📌 *${this.escapeMarkdown(bounty.title)}*\n`;
        message += `🏢 Repository: \`${bounty.repository}\`\n`;
        
        if (bounty.amount) {
          message += `💰 Amount: ${this.escapeMarkdown(bounty.amount)}\n`;
        }
        
        if (bounty.labels.length > 0) {
          message += `🏷️ Labels: ${bounty.labels.slice(0, 3).map(l => `\`${l}\``).join(', ')}\n`;
        }
        
        message += `🔗 [View Issue](${bounty.url})\n\n`;
      }

      if (bounties.length > 10) {
        message += `_...and ${bounties.length - 10} more bounties_\n`;
      }

      const url = `https://api.telegram.org/bot${this.config.telegramBotToken}/sendMessage`;
      
      await axios.post(url, {
        chat_id: this.config.telegramChatId,
        text: message,
        parse_mode: 'Markdown',
        disable_web_page_preview: true
      });

      console.log('✅ Telegram notification sent');
    } catch (error) {
      console.error('❌ Error sending Telegram notification:', error.message);
    }
  }

  async sendDiscordNotification(bounties) {
    try {
      const count = bounties.length;
      const plural = count === 1 ? 'Opportunity' : 'Opportunities';
      
      const embeds = bounties.slice(0, 10).map(bounty => {
        const embed = {
          title: bounty.title.substring(0, 256),
          url: bounty.url,
          color: 0x00ff00,
          fields: [
            {
              name: '🏢 Repository',
              value: bounty.repository,
              inline: true
            }
          ],
          timestamp: bounty.createdAt,
          footer: {
            text: `Issue #${bounty.number}`
          }
        };

        if (bounty.amount) {
          embed.fields.push({
            name: '💰 Amount',
            value: bounty.amount,
            inline: true
          });
        }

        if (bounty.labels.length > 0) {
          embed.fields.push({
            name: '🏷️ Labels',
            value: bounty.labels.slice(0, 5).join(', ').substring(0, 1024),
            inline: false
          });
        }

        return embed;
      });

      await axios.post(this.config.discordWebhookUrl, {
        content: `🎯 **Bounty Alert: ${count} New ${plural} Found**`,
        embeds: embeds
      });

      console.log('✅ Discord notification sent');
    } catch (error) {
      console.error('❌ Error sending Discord notification:', error.message);
    }
  }

  escapeMarkdown(text) {
    return text.replace(/([_*\[\]()~`>#+\-=|{}.!])/g, '\\$1');
  }
}

module.exports = NotificationService;
