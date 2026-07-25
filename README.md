# BountyScout 🎯

Automated bug bounty opportunity finder and notification system.

## Features

- 🔍 Automatically scans multiple bug bounty platforms
- 🎯 Smart filtering based on your criteria
- 📧 Multi-channel notifications (Email, Slack, Webhook)
- ✅ Proper grammar in all notifications ("Opportunities" not "Opportunityies")

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');
const { formatBountyAlertTitle } = require('./src/utils/notificationFormatter');

// Format notification title
const title = formatBountyAlertTitle(15);
console.log(title); // "🎯 Bounty Alert: 15 New Opportunities found"

// Send notifications
const opportunities = [
  {
    id: 1,
    title: 'XSS Vulnerability',
    platform: 'HackerOne',
    reward: '$500',
    url: 'https://example.com/bounty/1'
  }
];

const config = {
  slack: {
    webhookUrl: 'https://hooks.slack.com/services/YOUR/WEBHOOK/URL'
  },
  webhook: 'https://your-webhook-url.com/notify'
};

await sendBountyAlert(opportunities, config);
```

## Configuration

Create a `config.json` file:

```json
{
  "notifications": {
    "email": {
      "enabled": true,
      "to": "your-email@example.com"
    },
    "slack": {
      "enabled": true,
      "webhookUrl": "https://hooks.slack.com/services/YOUR/WEBHOOK/URL"
    },
    "webhook": {
      "enabled": true,
      "url": "https://your-webhook-url.com/notify"
    }
  },
  "filters": {
    "minReward": 100,
    "platforms": ["HackerOne", "Bugcrowd", "Intigriti"],
    "keywords": ["web", "api", "mobile"]
  }
}
```

## Testing

```bash
npm test
```

## API Reference

### `formatBountyAlertTitle(count)`

Formats a notification title with proper grammar.

**Parameters:**
- `count` (number): Number of opportunities found

**Returns:** String with formatted title

**Example:**
```javascript
formatBountyAlertTitle(1);  // "🎯 Bounty Alert: 1 New Opportunity found"
formatBountyAlertTitle(15); // "🎯 Bounty Alert: 15 New Opportunities found"
```

### `sendBountyAlert(opportunities, notificationConfig)`

Sends notifications about new bounty opportunities.

**Parameters:**
- `opportunities` (Array): Array of opportunity objects
- `notificationConfig` (Object): Configuration for notification channels

**Returns:** Promise resolving to notification object

## Bug Fixes

### Fixed Typo in Notification Title

**Issue:** Notification title showed "Opportunityies" instead of "Opportunities"

**Fix:** Implemented proper pluralization logic:
- Singular: "1 New Opportunity found"
- Plural: "15 New Opportunities found"

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
