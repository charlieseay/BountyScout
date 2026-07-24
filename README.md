# 🎯 BountyScout

Automated bounty opportunity finder that scans GitHub and GitLab for new bounty issues and sends notifications.

## Features

- 🔍 Automatically searches GitHub and GitLab for bounty opportunities
- 📱 Sends notifications via Telegram and Discord
- 💾 Tracks seen bounties to avoid duplicates
- ⏰ Runs on a schedule via GitHub Actions
- 🚀 Easy to set up and configure

## Setup

### 1. Fork this repository

### 2. Configure Secrets

Go to your repository Settings → Secrets and variables → Actions, and add:

- `GITHUB_TOKEN` - Automatically provided by GitHub Actions (no need to add)
- `TELEGRAM_BOT_TOKEN` - (Optional) Your Telegram bot token from @BotFather
- `TELEGRAM_CHAT_ID` - (Optional) Your Telegram chat ID
- `DISCORD_WEBHOOK_URL` - (Optional) Your Discord webhook URL

### 3. Enable GitHub Actions

Go to the Actions tab and enable workflows.

## Local Development

```bash
# Install dependencies
npm install

# Set environment variables
export GITHUB_TOKEN=your_token
export TELEGRAM_BOT_TOKEN=your_bot_token
export TELEGRAM_CHAT_ID=your_chat_id
export DISCORD_WEBHOOK_URL=your_webhook_url

# Run the scout
npm start
```

## How It Works

1. The scout searches GitHub and GitLab for issues with bounty-related labels and keywords
2. New bounties are compared against previously seen ones
3. Notifications are sent for new opportunities
4. Data is saved to track seen bounties

## Notification Format

Notifications include:
- Issue title
- Platform (GitHub/GitLab)
- Repository name
- Direct link to the issue
- Relevant labels

## Schedule

By default, the scout runs every 6 hours. You can modify the schedule in `.github/workflows/bounty-scout.yml`:

```yaml
schedule:
  - cron: '0 */6 * * *'  # Every 6 hours
```

## Manual Trigger

You can manually trigger the workflow from the Actions tab → Bounty Scout → Run workflow.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
