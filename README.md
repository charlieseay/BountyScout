# 🎯 BountyScout

Automated bounty hunting scout that finds and notifies you about new bug bounties and rewards across multiple platforms.

## Features

- 🔍 Automatically searches for bounties on GitHub, Gitcoin, and more
- 📢 Sends notifications via Discord and Telegram
- ⏰ Runs on a schedule (every 6 hours by default)
- 💾 Tracks previously found bounties to avoid duplicates
- 🚀 Easy to set up and deploy

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/vansh-09/BountyScout.git
cd BountyScout
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file or set the following environment variables:

```env
# GitHub token (optional but recommended to avoid rate limits)
GITHUB_TOKEN=your_github_token

# Discord webhook URL (optional)
DISCORD_WEBHOOK_URL=your_discord_webhook_url

# Telegram bot configuration (optional)
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
```

### 4. Run locally

```bash
npm start
```

## GitHub Actions Setup

The repository includes a GitHub Actions workflow that runs automatically every 6 hours.

### Configure Secrets

Go to your repository settings and add the following secrets:

1. `GITHUB_TOKEN` - Automatically provided by GitHub Actions
2. `DISCORD_WEBHOOK_URL` - Your Discord webhook URL (optional)
3. `TELEGRAM_BOT_TOKEN` - Your Telegram bot token (optional)
4. `TELEGRAM_CHAT_ID` - Your Telegram chat ID (optional)

### Manual Trigger

You can manually trigger the workflow from the Actions tab in your GitHub repository.

## Supported Platforms

- **GitHub**: Searches for issues with bounty-related labels
- **Gitcoin**: Fetches open bounties from Gitcoin
- **HackerOne**: Coming soon

## Notification Channels

### Discord

1. Create a webhook in your Discord server
2. Add the webhook URL to your environment variables

### Telegram

1. Create a bot using [@BotFather](https://t.me/botfather)
2. Get your chat ID by messaging [@userinfobot](https://t.me/userinfobot)
3. Add both values to your environment variables

## Configuration

Edit `src/config.js` to customize:

- Search platforms
- Search queries
- Schedule interval
- Notification settings

## Data Storage

Bounty data is stored in `data/bounties.json` to track previously found bounties and avoid duplicate notifications.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Disclaimer

This tool is for informational purposes only. Always verify bounty details and eligibility before participating.
