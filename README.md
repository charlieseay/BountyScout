# 🎯 BountyScout

Automated bounty hunter that scouts GitHub for new bounty opportunities and notifies you instantly!

## Features

- 🔍 Automatically searches GitHub for bounty issues
- 📢 Sends notifications via Telegram and Discord
- 💾 Tracks previously found bounties to avoid duplicates
- ⏰ Runs on a schedule via GitHub Actions
- 💰 Extracts bounty amounts from issue descriptions

## Setup

### 1. Fork this repository

### 2. Configure Secrets

Go to your repository Settings → Secrets and variables → Actions, and add:

- `GITHUB_TOKEN` (automatically provided by GitHub Actions)
- `TELEGRAM_BOT_TOKEN` (optional) - Get from [@BotFather](https://t.me/botfather)
- `TELEGRAM_CHAT_ID` (optional) - Your Telegram chat ID
- `DISCORD_WEBHOOK_URL` (optional) - Discord webhook URL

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

## Configuration

Edit `src/config.js` to customize:
- Search queries
- Maximum bounties per notification
- Data file location

## How It Works

1. **Scout**: Searches GitHub for issues with bounty-related labels and keywords
2. **Compare**: Checks against previously found bounties
3. **Notify**: Sends alerts for new bounties via configured channels
4. **Store**: Saves bounty data to avoid duplicate notifications

## Notification Channels

### Telegram
1. Create a bot with [@BotFather](https://t.me/botfather)
2. Get your chat ID from [@userinfobot](https://t.me/userinfobot)
3. Add secrets to repository

### Discord
1. Create a webhook in your Discord server
2. Copy the webhook URL
3. Add as `DISCORD_WEBHOOK_URL` secret

## Schedule

By default, BountyScout runs every 6 hours. Modify `.github/workflows/bounty-scout.yml` to change the schedule:

```yaml
schedule:
  - cron: '0 */6 * * *'  # Every 6 hours
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details
