# 🎯 BountyScout

Automated bounty hunting opportunity scout that monitors multiple platforms for new bug bounties and opportunities.

## Features

- 🔍 Automatically scans GitHub for bounty-labeled issues
- 📢 Sends notifications via Telegram and Discord
- 💾 Tracks previously found bounties to avoid duplicates
- ⏰ Runs on a schedule via GitHub Actions
- 🚀 Easy to set up and customize

## Setup

### 1. Fork this repository

### 2. Configure Secrets

Go to your repository Settings → Secrets and variables → Actions, and add:

- `GITHUB_TOKEN` - Automatically provided by GitHub Actions
- `TELEGRAM_BOT_TOKEN` - (Optional) Your Telegram bot token from @BotFather
- `TELEGRAM_CHAT_ID` - (Optional) Your Telegram chat ID
- `DISCORD_WEBHOOK_URL` - (Optional) Your Discord webhook URL

### 3. Enable GitHub Actions

Go to the Actions tab and enable workflows.

## How It Works

1. **Scheduled Scanning**: Runs every 6 hours (configurable in `.github/workflows/bounty-scout.yml`)
2. **Platform Monitoring**: Searches GitHub for issues with bounty-related labels
3. **Duplicate Detection**: Compares against previously found bounties
4. **Notifications**: Sends alerts through configured channels
5. **Data Persistence**: Saves bounty data to track history

## Manual Trigger

You can manually trigger a scan:
1. Go to Actions tab
2. Select "Bounty Scout" workflow
3. Click "Run workflow"

## Customization

### Adjust Scan Frequency

Edit `.github/workflows/bounty-scout.yml`:

```yaml
schedule:
  - cron: '0 */6 * * *'  # Every 6 hours
```

### Add More Platforms

Edit `src/index.js` and add new platform parsers in the `CONFIG.platforms` array.

### Modify Search Queries

Edit the `queries` array in the `fetchGitHubBounties()` method.

## Notifications

### Telegram Setup

1. Create a bot with @BotFather
2. Get your chat ID by messaging @userinfobot
3. Add secrets to repository

### Discord Setup

1. Create a webhook in your Discord server
2. Copy the webhook URL
3. Add as `DISCORD_WEBHOOK_URL` secret

## Data Storage

Bounty data is stored in `data/bounties.json` and committed to the repository.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own bounty hunting!

## Disclaimer

This tool is for educational and informational purposes. Always follow the rules and guidelines of bug bounty programs.
