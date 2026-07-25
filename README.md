# 🎯 BountyScout

Automated GitHub bounty hunter that scouts for new bounty opportunities across GitHub repositories.

## Features

- 🔍 Automatically searches for bounty issues across GitHub
- 📊 Tracks and stores bounty information
- 🔔 Sends notifications when new bounties are found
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

### 3. Configure secrets

Add the following secrets to your GitHub repository:

- `GITHUB_TOKEN`: Your GitHub personal access token (automatically provided in GitHub Actions)
- `NOTIFICATION_WEBHOOK`: (Optional) Webhook URL for notifications (Discord, Slack, etc.)

### 4. Run locally

```bash
export GITHUB_TOKEN=your_token_here
node src/scout.js
```

## GitHub Actions

The scout runs automatically every 6 hours via GitHub Actions. You can also trigger it manually from the Actions tab.

## Data Storage

Bounty data is stored in `data/bounties.json` with the following structure:

```json
{
  "bounties": [
    {
      "id": 123456,
      "title": "Fix bug in authentication",
      "url": "https://github.com/user/repo/issues/1",
      "repository": "user/repo",
      "labels": ["bounty", "bug"],
      "amount": "$100",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z",
      "state": "open",
      "author": "username"
    }
  ],
  "lastUpdated": "2024-01-01T00:00:00Z",
  "totalFound": 10,
  "newInLastRun": 3
}
```

## Notification Format

When new bounties are found, a notification is sent with:

- Title: "🎯 Bounty Alert: X New Opportunities Found"
- List of bounties with title, repository, amount, and URL

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details
