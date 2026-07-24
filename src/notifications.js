const axios = require('axios');
const logger = require('./utils/logger');

class NotificationService {
  constructor() {
    this.discordWebhook = process.env.DISCORD_WEBHOOK_URL;
    this.slackWebhook = process.env.SLACK_WEBHOOK_URL;
    this.telegramToken = process.env.TELEGRAM_BOT_TOKEN;
    this.telegramChatId = process.env.TELEGRAM_CHAT_ID;
  }

  async notify(bounties) {
    if (bounties.length === 0) {
      return;
    }

    const message = this.formatMessage(bounties);

    const notifications = [];

    if (this.discordWebhook) {
      notifications.push(this.sendDiscord(bounties));
    }

    if (this.slackWebhook) {
      notifications.push(this.sendSlack(bounties));
    }

    if (this.telegramToken && this.telegramChatId) {
      notifications.push(this.sendTelegram(bounties));
    }

    if (notifications.length === 0) {
      logger.warn('No notification channels configured');
      return;
    }

    await Promise.allSettled(notifications);
  }

  formatMessage(bounties) {
    const count = bounties.length;
    const plural = count === 1 ? 'y' : 'ies';
    return `🎯 Bounty Alert: ${count} New Opportunit${plural} Found`;
  }

  async sendDiscord(bounties) {
    try {
      const embeds = bounties.slice(0, 10).map((bounty) => ({
        title: bounty.title,
        url: bounty.url,
        description: `Platform: ${bounty.platform}\nRepository: ${bounty.repository}`,
        color: 0x00ff00,
        fields: [
          {
            name: 'Amount',
            value: bounty.amount ? `$${bounty.amount}` : 'Not specified',
            inline: true,
          },
          {
            name: 'Labels',
            value: bounty.labels.slice(0, 3).join(', ') || 'None',
            inline: true,
          },
        ],
        timestamp: bounty.createdAt,
      }));

      await axios.post(this.discordWebhook, {
        content: this.formatMessage(bounties),
        embeds,
      });

      logger.info('Discord notification sent');
    } catch (error) {
      logger.error('Failed to send Discord notification:', error.message);
    }
  }

  async sendSlack(bounties) {
    try {
      const blocks = [
        {
          type: 'header',
          text: {
            type: 'plain_text',
            text: this.formatMessage(bounties),
            emoji: true,
          },
        },
        {
          type: 'divider',
        },
      ];

      for (const bounty of bounties.slice(0, 10)) {
        blocks.push({
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `*<${bounty.url}|${bounty.title}>*\n${bounty.platform} • ${bounty.repository}\nAmount: ${bounty.amount ? `$${bounty.amount}` : 'Not specified'}`,
          },
        });
      }

      await axios.post(this.slackWebhook, { blocks });

      logger.info('Slack notification sent');
    } catch (error) {
      logger.error('Failed to send Slack notification:', error.message);
    }
  }

  async sendTelegram(bounties) {
    try {
      let message = `${this.formatMessage(bounties)}\n\n`;

      for (const bounty of bounties.slice(0, 10)) {
        message += `🔹 *${this.escapeMarkdown(bounty.title)}*\n`;
        message += `Platform: ${bounty.platform}\n`;
        message += `Repository: ${this.escapeMarkdown(bounty.repository)}\n`;
        message += `Amount: ${bounty.amount ? `$${bounty.amount}` : 'Not specified'}\n`;
        message += `Link: ${bounty.url}\n\n`;
      }

      await axios.post(
        `https://api.telegram.org/bot${this.telegramToken}/sendMessage`,
        {
          chat_id: this.telegramChatId,
          text: message,
          parse_mode: 'Markdown',
          disable_web_page_preview: true,
        }
      );

      logger.info('Telegram notification sent');
    } catch (error) {
      logger.error('Failed to send Telegram notification:', error.message);
    }
  }

  escapeMarkdown(text) {
    return text.replace(/[_*\[\]()~`>#+=|{}.!-]/g, '\\$&');
  }
}

module.exports = NotificationService;