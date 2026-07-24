# 🎯 BountyScout

Automated bug bounty opportunity scout that monitors multiple platforms and creates GitHub issues when new opportunities are found.

## Features

- 🔍 Monitors multiple bug bounty platforms (HackerOne, Bugcrowd, Intigriti, YesWeHack)
- 🤖 Automated scanning every 6 hours via GitHub Actions
- 📊 Tracks new opportunities and creates GitHub issues
- 💾 Persistent storage to avoid duplicate notifications
- 🏷️ Automatic labeling and categorization

## Setup

1. Fork this repository
2. Enable GitHub Actions in your repository settings
3. The workflow will run automatically every 6 hours
4. You can also manually trigger it from the Actions tab

## How It Works

1. **Scout Phase**: The `scout.js` script fetches current bounty opportunities from various platforms
2. **Comparison**: Compares with previously discovered bounties stored in `data/bounties.json`
3. **Issue Creation**: If new bounties are found, `create-issue.js` creates a GitHub issue with details
4. **Notification**: You'll receive a notification about the new issue with all the opportunities

## Manual Usage

```bash
# Install dependencies
npm install

# Run the scout
npm run scout

# Create issue from new bounties
npm run create-issue

# Or run both
npm start
```

## Configuration

The workflow runs automatically, but you can customize:

- **Schedule**: Edit the cron expression in `.github/workflows/bounty-scout.yml`
- **Platforms**: Modify the `PLATFORMS` array in `src/scout.js`
- **Labels**: Change issue labels in `src/create-issue.js`

## Data Storage

Bounty data is stored in the `data/` directory:
- `bounties.json`: All discovered bounties
- `new-bounties.json`: Newly discovered bounties (temporary)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Disclaimer

This tool is for informational purposes only. Always verify bounty details on the official platform before participating.

---

*Happy Bug Hunting! 🐛🎯*