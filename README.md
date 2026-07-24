# BountyScout

A tool to scout and notify about new bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Multi-channel notifications (Console, Webhook, Email)
- 🔔 Customizable alert formatting
- 📊 Opportunity aggregation and filtering

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the root directory:

```env
# Notification Settings
ENABLE_CONSOLE_NOTIFICATIONS=true
WEBHOOK_URL=https://your-webhook-url.com/notify
EMAIL_ENABLED=false
EMAIL_TO=your-email@example.com
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');

// Send notification for new opportunities
const opportunities = [
  { title: 'XSS Vulnerability', reward: '$500', platform: 'HackerOne' },
  { title: 'SQL Injection', reward: '$1000', platform: 'Bugcrowd' }
];

await sendBountyAlert(14, opportunities);
```

## Notification Format

Notifications are automatically formatted based on the number of opportunities:

- Single opportunity: "🎯 Bounty Alert: 1 New Opportunity found"
- Multiple opportunities: "🎯 Bounty Alert: 14 New Opportunities found"

## Testing

```bash
npm test
```

## API Reference

### `formatBountyAlertTitle(count)`

Formats a notification title based on the opportunity count.

**Parameters:**
- `count` (number): Number of new opportunities (must be non-negative)

**Returns:** (string) Formatted notification title

**Throws:** Error if count is negative or not a number

### `sendBountyAlert(opportunityCount, opportunities)`

Sends bounty alert notifications through configured channels.

**Parameters:**
- `opportunityCount` (number): Total number of new opportunities
- `opportunities` (Array): Array of opportunity objects (optional)

**Returns:** Promise<Object> Notification object

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
