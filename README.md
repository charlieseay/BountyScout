# 🎯 BountyScout

Automated bounty hunting scout that finds new bug bounty and reward opportunities across multiple platforms.

## Features

- 🔍 **Multi-Platform Search**: Scans GitHub issues and Gitcoin for bounty opportunities
- 🔔 **Smart Notifications**: Get alerted only when new bounties are discovered
- 💾 **Persistent Storage**: Tracks previously found bounties to avoid duplicates
- 🤖 **Automated Scanning**: Runs on a schedule via GitHub Actions
- 📊 **Detailed Reporting**: Saves notification history and bounty data

## Setup

### 1. Clone the Repository

```bash
git clone https://github.com/vansh-09/BountyScout.git
cd BountyScout
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Optional: GitHub Personal Access Token for higher rate limits
GITHUB_TOKEN=your_github_token_here

# Optional: Discord/Slack webhook URL for notifications
NOTIFICATION_WEBHOOK=your_webhook_url_here
```

### 4. Run Locally

```bash
npm start
```

## GitHub Actions Setup

The repository includes a GitHub Actions workflow that runs automatically every 6 hours.

### Required Secrets

Add these secrets to your repository (Settings → Secrets and variables → Actions):

- `GITHUB_TOKEN`: Automatically provided by GitHub Actions
- `NOTIFICATION_WEBHOOK`: (Optional) Your Discord/Slack webhook URL

### Manual Trigger

You can manually trigger the workflow from the Actions tab in your repository.

## How It Works

1. **Fetch Bounties**: Scans multiple sources for open bounty opportunities
2. **Compare**: Checks against previously found bounties
3. **Notify**: Alerts you about new opportunities via console, webhooks, and saved notifications
4. **Store**: Saves the current state for future comparisons

## Data Storage

- `data/bounties.json`: Current list of all bounties
- `data/bounties-YYYY-MM-DD.json`: Daily backups
- `notifications/bounties-*.json`: Notification history

## Supported Platforms

- **GitHub Issues**: Searches for issues with bounty-related labels
- **Gitcoin**: Fetches open bounties from Gitcoin platform

## Notification Formats

BountyScout supports:
- Console output
- Discord webhooks
- Slack webhooks
- JSON file notifications

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Disclaimer

This tool is for informational purposes only. Always verify bounty details and legitimacy before participating.
