# BountyScout

Automated bounty opportunity scanner and notification system.

## Features

- 🔍 Scans multiple platforms for new bounty opportunities
- 🎯 Smart notifications with proper grammar
- 📊 Tracks and reports new opportunities
- 🔔 Multi-channel notifications (Slack, Discord, Email)

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file with the following variables:

```env
# Notification Channels
SLACK_WEBHOOK_URL=your_slack_webhook_url
DISCORD_WEBHOOK_URL=your_discord_webhook_url
EMAIL_ENABLED=true
EMAIL_RECIPIENT=your@email.com

# Scanner Configuration
SCAN_INTERVAL=3600000
```

## Usage

```javascript
const { sendBountyNotification } = require('./src/services/notificationService');

// Send notification for new opportunities
await sendBountyNotification(12, opportunities);
```

## Notification Format

The system automatically formats notifications with proper grammar:

- Single opportunity: "🎯 Bounty Alert: 1 New Opportunity was found"
- Multiple opportunities: "🎯 Bounty Alert: 12 New Opportunities were found"

## Testing

```bash
npm test
```

## Contributing

Contributions are welcome! Please ensure all tests pass before submitting a PR.

## License

MIT
