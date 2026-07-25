# BountyScout 🎯

Automated bounty opportunity finder and notification system.

## Features

- 🔍 Automated bounty scanning
- 🎯 Smart opportunity detection
- 📢 Multi-channel notifications
- ✅ Proper pluralization in alerts ("Opportunity" vs "Opportunities")

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');
const { formatBountyAlertTitle } = require('./src/utils/notificationFormatter');

// Format a notification title
const title = formatBountyAlertTitle(15);
console.log(title); // "🎯 Bounty Alert: 15 New Opportunities found"

// Send a bounty alert
const opportunities = [
  { title: 'Bug Bounty 1', reward: '$500' },
  { title: 'Bug Bounty 2', reward: '$1000' }
];

await sendBountyAlert(opportunities.length, opportunities);
```

## Notification Format

The notification system automatically handles proper pluralization:
- 1 opportunity: "🎯 Bounty Alert: 1 New Opportunity found"
- Multiple opportunities: "🎯 Bounty Alert: 15 New Opportunities found"

## Testing

```bash
npm test
```

## Configuration

Configure notification channels through environment variables:

```bash
SLACK_WEBHOOK_URL=your_slack_webhook
DISCORD_WEBHOOK_URL=your_discord_webhook
EMAIL_SERVICE=your_email_service
```

## Contributing

Contributions are welcome! Please ensure all tests pass before submitting a PR.

## License

MIT
