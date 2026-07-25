# 🎯 BountyScout

Automated bounty hunting opportunity finder that scouts for new bug bounties and security opportunities across multiple platforms.

## Features

- 🔍 Automatically searches for new bounty opportunities
- 📱 Sends notifications via Telegram and Discord
- 🤖 Runs on GitHub Actions (every 6 hours)
- 💾 Tracks previously found bounties to avoid duplicates
- 🌐 Supports multiple platforms (GitHub, HackerOne, Bugcrowd, etc.)

## Setup

### 1. Fork this repository

### 2. Configure Secrets

Go to your repository Settings → Secrets and variables → Actions, and add:

#### Required:
- `GITHUB_TOKEN` - Automatically provided by GitHub Actions

#### Optional (for notifications):
- `TELEGRAM_BOT_TOKEN` - Your Telegram bot token from [@BotFather](https://t.me/botfather)
- `TELEGRAM_CHAT_ID` - Your Telegram chat ID
- `DISCORD_WEBHOOK_URL` - Your Discord webhook URL

### 3. Enable GitHub Actions

Go to the Actions tab and enable workflows.

## Local Development

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file:

```env
GITHUB_TOKEN=your_github_token
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_chat_id
DISCORD_WEBHOOK_URL=your_discord_webhook
```

### Run

```bash
npm start
```

## How It Works

1. **Fetch**: Searches for bounty opportunities across configured platforms
2. **Compare**: Compares with previously found bounties
3. **Notify**: Sends alerts for new opportunities via Telegram/Discord
4. **Store**: Saves current bounties to avoid duplicate notifications

## Notification Setup

### Telegram

1. Create a bot with [@BotFather](https://t.me/botfather)
2. Get your chat ID by messaging [@userinfobot](https://t.me/userinfobot)
3. Add both values as repository secrets

### Discord

1. Go to Server Settings → Integrations → Webhooks
2. Create a new webhook
3. Copy the webhook URL
4. Add it as a repository secret

## Supported Platforms

- ✅ GitHub Issues (with bounty labels)
- 🔄 HackerOne (coming soon)
- 🔄 Bugcrowd (coming soon)
- 🔄 Intigriti (coming soon)
- 🔄 HackenProof (coming soon)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Disclaimer

This tool is for educational and informational purposes. Always follow the rules and guidelines of bug bounty programs.
