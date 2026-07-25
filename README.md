# BountyScout

Automated bug bounty opportunity finder and notification system.

## Features

- 🎯 Automated bounty opportunity discovery
- 📬 Smart notification system with proper grammar
- 🔔 Multi-channel notifications (Discord, Slack, Email)
- 📊 Opportunity tracking and analytics

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');

// Send notification for new opportunities
await sendBountyAlert(3, [
  { title: 'XSS Vulnerability', reward: '$500' },
  { title: 'SQL Injection', reward: '$1000' },
  { title: 'CSRF Bug', reward: '$250' }
]);
```

## Testing

```bash
npm test
```

## Notification Format

The system automatically formats notifications with proper grammar:

- Single opportunity: "🎯 Bounty Alert: 1 New Opportunity found"
- Multiple opportunities: "🎯 Bounty Alert: 3 New Opportunities found"

## API

### `sendBountyAlert(count, opportunities)`

Sends a bounty alert notification.

**Parameters:**
- `count` (number): Number of new opportunities
- `opportunities` (Array): Array of opportunity objects

**Returns:** Promise<Object> with notification result

### `formatBountyAlertTitle(count)`

Formats the notification title with proper grammar.

**Parameters:**
- `count` (number): Number of opportunities

**Returns:** String with formatted title

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
