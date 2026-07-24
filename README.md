# 🎯 BountyScout

Automated bounty hunting scout that finds and tracks bug bounties and rewards across GitHub.

## 📊 Stats

- **Total Bounties Found:** 0
- **New Bounties (Last Run):** 0
- **Last Updated:** Never

## 🚀 Features

- 🔍 Automatically searches for bounty-labeled issues on GitHub
- 📊 Tracks new opportunities and updates statistics
- 🤖 Runs automatically via GitHub Actions
- 📝 Updates README with latest findings
- 💾 Maintains historical data of bounties

## 🎯 Recent Bounties

No bounties found yet.

## 🛠️ Setup

1. Fork this repository
2. Enable GitHub Actions in your fork
3. The workflow will run automatically every 6 hours
4. Check the `data/bounties.json` file for all found bounties

## 📋 Manual Run

You can manually trigger the bounty scout:

1. Go to the "Actions" tab
2. Select "Bounty Scout" workflow
3. Click "Run workflow"

## 🔧 Local Development

```bash
# Install dependencies
npm install

# Set your GitHub token
export GITHUB_TOKEN=your_github_token_here

# Run the scout
npm start
```

## 📁 Project Structure

```
.
├── .github/
│   └── workflows/
│       └── bounty-scout.yml    # GitHub Actions workflow
├── src/
│   └── index.js                # Main scout logic
├── data/
│   ├── bounties.json           # Current bounties
│   └── previous-bounties.json  # Historical data
├── package.json
└── README.md
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Add new bounty platforms
- Improve search queries
- Enhance notification systems
- Fix bugs and improve code

## 📄 License

MIT License - feel free to use this project for your own bounty hunting!

## ⚠️ Disclaimer

This tool is for informational purposes only. Always verify bounty details and eligibility before participating.
