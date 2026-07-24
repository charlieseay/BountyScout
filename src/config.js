module.exports = {
  platforms: ['github', 'gitcoin'],
  
  // GitHub configuration
  github: {
    token: process.env.GITHUB_TOKEN,
    searchQueries: [
      'label:bounty state:open',
      'label:"bug bounty" state:open',
      'label:reward state:open',
      'bounty in:title state:open',
      'reward in:title state:open'
    ]
  },
  
  // Notification configuration
  notifications: {
    discord: {
      enabled: !!process.env.DISCORD_WEBHOOK_URL,
      webhookUrl: process.env.DISCORD_WEBHOOK_URL
    },
    telegram: {
      enabled: !!(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID),
      botToken: process.env.TELEGRAM_BOT_TOKEN,
      chatId: process.env.TELEGRAM_CHAT_ID
    }
  },
  
  // Scheduling configuration
  schedule: {
    interval: '0 */6 * * *' // Every 6 hours
  }
};
