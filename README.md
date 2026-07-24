# BountyScout 🎯

Automated GitHub bounty opportunity scout that finds and tracks open bounty issues across GitHub.

## Features

- 🔍 Automatically searches for bounty opportunities across GitHub
- 📊 Tracks new bounties and prevents duplicates
- 🔔 Creates GitHub issues to alert you about new opportunities
- ⏰ Runs on a schedule (every 6 hours by default)
- 🚀 Easy to set up and customize

## How It Works

1. **Scout**: Searches GitHub for issues with bounty-related labels and keywords
2. **Track**: Compares found bounties with existing ones to identify new opportunities
3. **Alert**: Creates a GitHub issue with details about new bounties found

## Setup

1. Fork or clone this repository
2. Enable GitHub Actions in your repository settings
3. The workflow will run automatically every 6 hours
4. You can also manually trigger it from the Actions tab

## Manual Usage

```bash
# Install dependencies (if any added in future)
npm install

# Run the scout
npm run scout

# Create issue for new bounties
npm run create-issue

# Or run both
npm start
```

## Configuration

The workflow searches for issues with:
- Label: `bounty`, `bug bounty`, or `reward`
- Title containing: `bounty` or `reward`
- State: Open issues only

## Data Storage

Bounty data is stored in `data/bounties.json` with the following structure:

```json
{
  "bounties": [
    {
      "id": 123456,
      "title": "Issue title",
      "url": "https://github.com/...",
      "repository": "owner/repo",
      "state": "open",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z",
      "labels": ["bounty"],
      "body": "Issue description..."
    }
  ],
  "lastChecked": "2024-01-01T00:00:00Z"
}
```

## Customization

### Change Schedule

Edit `.github/workflows/bounty-scout.yml` and modify the cron expression:

```yaml
schedule:
  - cron: '0 */6 * * *'  # Every 6 hours
```

### Add Search Queries

Edit `src/scout.js` and add queries to the `queries` array:

```javascript
const queries = [
  'label:bounty is:issue is:open',
  'your-custom-query-here'
];
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own bounty hunting!

## Disclaimer

This tool is for informational purposes only. Always verify bounty details and legitimacy before participating in any bounty program.
