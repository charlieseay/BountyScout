# 🎯 BountyScout

Automated bounty hunter that scouts GitHub for bug bounties and rewards, then notifies you via Telegram or Discord.

## Features

- 🔍 Automatically searches GitHub for bounty-tagged issues
- 💰 Extracts bounty amounts from issue titles and descriptions
- 📱 Sends notifications via Telegram and/or Discord
- 🤖 Runs automatically via GitHub Actions
- 💾 Tracks previously found bounties to avoid duplicates
- ⚡ Configurable search queries and notification channels

## Setup

### 1. Fork this repository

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

## How It Works

1. **Search**: Scouts GitHub for issues with bounty-related labels and keywords
2. **Filter**: Identifies new bounties not previously seen
3. **Extract**: Pulls out bounty amounts and relevant details
4. **Notify**: Sends formatted notifications to your configured channels
5. **Store**: Saves bounty data to avoid duplicate notifications

## Notification Channels

### Telegram Setup

1. Create a bot via [@BotFather](https://t.me/botfather)
2. Get your chat ID by messaging [@userinfobot](https://t.me/userinfobot)
3. Add both values as repository secrets

### Discord Setup

1. Go to Server Settings → Integrations → Webhooks
2. Create a new webhook
3. Copy the webhook URL
4. Add it as a repository secret

## Customization

Edit `src/bountyScout.js` to customize:
- Search queries
- Bounty amount extraction patterns
- Number of results per query

Edit `.github/workflows/bounty-scout.yml` to customize:
- Run frequency (default: every 6 hours)
- Node.js version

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

## Data Storage

Bounty data is stored in `data/bounties.json` and committed to the repository to maintain state between runs.

## License

MIT

## Contributing

Pull requests are welcome! For major changes, please open an issue first.

## Disclaimer

This tool is for informational purposes only. Always verify bounty details and terms directly with the repository owners before starting work.
