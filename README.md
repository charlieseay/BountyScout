# 🎯 BountyScout

Automated bounty hunter that scouts GitHub for bug bounties, rewards, and paid opportunities.

## Features

- 🔍 Automatically searches GitHub for issues with bounty/reward labels
- 📢 Sends notifications via Telegram and Discord
- 💾 Tracks previously found bounties to avoid duplicates
- ⏰ Runs on a schedule via GitHub Actions
- 🚀 Easy to set up and configure

## Setup

### 1. Fork this repository

### 2. Configure Secrets

Go to your repository Settings → Secrets and variables → Actions, and add:

#### Required (at least one notification channel):
- `TELEGRAM_BOT_TOKEN` - Your Telegram bot token (get from @BotFather)
- `TELEGRAM_CHAT_ID` - Your Telegram chat ID
- `DISCORD_WEBHOOK_URL` - Your Discord webhook URL

#### Optional:
- `GITHUB_TOKEN` - Automatically provided by GitHub Actions (increases API rate limits)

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
TELEGRAM_CHAT_ID=your_telegram_chat_id
DISCORD_WEBHOOK_URL=your_discord_webhook_url
```

### Run

```bash
npm start
```

## How It Works

1. **Scout**: Searches GitHub for issues with bounty-related labels
2. **Compare**: Checks against previously found bounties
3. **Notify**: Sends alerts for new opportunities via configured channels
4. **Store**: Saves current bounties to avoid duplicate notifications

## Notification Channels

### Telegram Setup

1. Create a bot with @BotFather on Telegram
2. Get your bot token
3. Start a chat with your bot
4. Get your chat ID from `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`

### Discord Setup

1. Go to your Discord server settings
2. Navigate to Integrations → Webhooks
3. Create a new webhook
4. Copy the webhook URL

## Schedule

By default, BountyScout runs every 6 hours. You can modify the schedule in `.github/workflows/bounty-scout.yml`:

```yaml
on:
  schedule:
    - cron: '0 */6 * * *'  # Every 6 hours
```

## Manual Trigger

You can manually trigger a scan from the Actions tab → Bounty Scout → Run workflow.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for any purpose.

## Disclaimer

This tool is for informational purposes only. Always verify bounty details and terms before participating in any bug bounty program.
