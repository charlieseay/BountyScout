# 🎯 BountyScout

Automated bounty hunting scout that finds and notifies you about new bug bounties and rewards across multiple platforms.

## Features

- 🔍 Automatically searches for bounties on GitHub and Gitcoin
- 🔔 Sends notifications via Discord, Slack, and Telegram
- 💾 Tracks previously found bounties to avoid duplicates
- ⏰ Runs on a schedule via GitHub Actions
- 💰 Extracts bounty amounts from issue descriptions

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

### 3. Configure notifications

Set up one or more notification channels by adding secrets to your GitHub repository:

#### Discord
1. Create a webhook in your Discord server
2. Add `DISCORD_WEBHOOK_URL` secret to your repository

#### Slack
1. Create an incoming webhook in your Slack workspace
2. Add `SLACK_WEBHOOK_URL` secret to your repository

#### Telegram
1. Create a bot using [@BotFather](https://t.me/botfather)
2. Get your chat ID by messaging [@userinfobot](https://t.me/userinfobot)
3. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` secrets to your repository

#### GitHub Token (Optional but recommended)
1. Create a personal access token with `public_repo` scope
2. Add `GITHUB_TOKEN` secret to increase API rate limits

### 4. Enable GitHub Actions

The workflow is configured to run every 6 hours. You can also trigger it manually from the Actions tab.

## Local Usage

```bash
# Set environment variables
export DISCORD_WEBHOOK_URL="your_webhook_url"
export GITHUB_TOKEN="your_github_token"

# Run the scout
npm start
```

## Configuration

### Modify search queries

Edit `src/scout.js` to customize the search queries for different bounty labels.

### Adjust schedule

Edit `.github/workflows/bounty-scout.yml` to change the cron schedule.

## Project Structure

```
BountyScout/
├── .github/
│   └── workflows/
│       └── bounty-scout.yml    # GitHub Actions workflow
├── src/
│   ├── index.js                # Main entry point
│   ├── scout.js                # Bounty searching logic
│   ├── notifications.js        # Notification service
│   ├── storage.js              # Data persistence
│   └── utils/
│       └── logger.js           # Logging utility
├── data/
│   └── bounties.json           # Stored bounty data (auto-generated)
├── package.json
└── README.md
```

## How It Works

1. **Scout**: Searches multiple platforms for bounties using various queries
2. **Compare**: Checks against previously found bounties to identify new ones
3. **Notify**: Sends notifications about new bounties to configured channels
4. **Store**: Saves the updated bounty list for future comparisons

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Disclaimer

This tool is for informational purposes only. Always verify bounty details and legitimacy before participating.