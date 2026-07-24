# 🎯 BountyScout

Automated bug bounty opportunity scanner that monitors various platforms and creates GitHub issues when new bounties are found.

## Features

- 🔍 Automatically scans bug bounty platforms
- 📊 Tracks new opportunities
- 🔔 Creates GitHub issues for new bounties
- ⏰ Runs on a schedule via GitHub Actions

## Setup

1. Fork this repository
2. Enable GitHub Actions in your repository settings
3. The workflow will run automatically every 6 hours
4. New bounties will be reported as GitHub issues

## Manual Run

You can manually trigger the workflow from the Actions tab:

1. Go to Actions
2. Select "Bounty Scout" workflow
3. Click "Run workflow"

## Configuration

The scanner checks the following platforms:
- HackerOne (more platforms can be added)

## Data Storage

Bounty data is stored in `data/bounties.json` and tracked between runs to identify new opportunities.

## How It Works

1. **Scout** (`src/scout.js`): Fetches current bounties from various platforms
2. **Compare**: Identifies new bounties by comparing with previous scan
3. **Report** (`src/create-issue.js`): Creates a GitHub issue with details of new bounties

## Issue Format

When new bounties are found, an issue is created with:
- Number of new opportunities
- Platform information
- Reward ranges
- Direct links to bounties

## Contributing

Contributions are welcome! Feel free to:
- Add new bounty platforms
- Improve parsing logic
- Enhance issue formatting
- Add tests

## License

MIT License - feel free to use and modify as needed.

## Disclaimer

This tool is for informational purposes only. Always verify bounty details on the official platforms before participating.