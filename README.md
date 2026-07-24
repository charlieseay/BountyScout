# 🎯 BountyScout

Automated bounty hunting scout that monitors GitHub for new bounty opportunities and sends notifications.

## Features

- 🔍 Automatically scans GitHub for issues with bounty labels
- 💰 Extracts bounty amounts from issue descriptions
- 📱 Sends notifications via Telegram and Discord
- 🤖 Runs automatically via GitHub Actions
- 📊 Tracks seen bounties to avoid duplicates
- ⚡ Configurable search queries and platforms

## Setup

### 1. Fork/Clone this repository

### 2. Configure Secrets

Go to your repository Settings → Secrets and variables → Actions, and add:

- `GITHUB_TOKEN` - Automatically provided by GitHub Actions (no need to add)
- `TELEGRAM_BOT_TOKEN` - (Optional) Your Telegram bot token from [@BotFather](https://t.me/botfather)
- `TELEGRAM_CHAT_ID` - (Optional) Your Telegram chat ID
- `DISCORD_WEBHOOK_URL` - (Optional) Your Discord webhook URL

### 3. Enable GitHub Actions

Go to the Actions tab and enable workflows.

### 4. Manual Run (Optional)

You can manually trigger the workflow from the Actions tab.

## Local Development

```bash
# Install dependencies
npm install

# Set environment variables
export GITHUB_TOKEN="your_github_token"
export TELEGRAM_BOT_TOKEN="your_telegram_token"
export TELEGRAM_CHAT_ID="your_chat_id"
export DISCORD_WEBHOOK_URL="your_discord_webhook"

# Run the scout
npm start
```

## How It Works

1. **Scanning**: The scout searches GitHub for issues with bounty-related labels and keywords
2. **Filtering**: New bounties are identified by comparing against previously seen bounties
3. **Extraction**: Bounty amounts are extracted from issue titles and descriptions
4. **Notification**: New bounties are sent to configured notification channels
5. **Storage**: Seen bounties are stored to prevent duplicate notifications

## Configuration

The scout runs every 6 hours by default. You can modify the schedule in `.github/workflows/bounty-scout.yml`:

```yaml
on:
  schedule:
    - cron: '0 */6 * * *'  # Every 6 hours
```

## Notification Formats

### Telegram
Receive formatted messages with:
- Bounty title and amount
- Repository name
- Direct link to the issue

### Discord
Receive rich embeds with:
- Color-coded alerts
- Organized fields
- Clickable links

## Data Storage

Bounty data is stored in the `data/` directory:
- `bounties.json` - Tracks all seen bounties
- `latest-bounties.json` - Contains the most recent scan results

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own bounty hunting!

## Disclaimer

This tool is for educational and informational purposes. Always verify bounty details and legitimacy before participating.
