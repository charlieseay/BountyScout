# BountyScout 🎯

Automated bug bounty opportunity finder and notifier.

## Features

- 🔍 Automatically scans for new bug bounty opportunities
- 📬 Smart notifications with proper grammar
- 🎯 Multi-platform support (HackerOne, Bugcrowd, Intigriti, etc.)
- ⚡ Real-time alerts

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyNotification } = require('./src/services/notificationService');
const { formatBountyNotification } = require('./src/utils/notificationFormatter');

// Send a notification for new opportunities
const opportunities = [
  { 
    id: '1', 
    title: 'XSS Vulnerability', 
    url: 'https://example.com/bounty/1',
    platform: 'HackerOne',
    reward: '$500'
  }
];

await sendBountyNotification(1, opportunities);
```

## Notification Format

The notification system automatically handles singular/plural forms:

- 0 opportunities: "🎯 Bounty Alert: No new opportunities found"
- 1 opportunity: "🎯 Bounty Alert: 1 New Opportunity found"
- 3 opportunities: "🎯 Bounty Alert: 3 New Opportunities found"

## Testing

```bash
npm test
```

## API

### `formatBountyNotification(count)`

Formats a notification title based on the number of opportunities.

**Parameters:**
- `count` (number): Number of new opportunities (must be non-negative)

**Returns:** (string) Formatted notification title

**Throws:** Error if count is invalid

### `sendBountyNotification(count, opportunities)`

Sends a bounty notification with opportunity details.

**Parameters:**
- `count` (number): Number of new opportunities
- `opportunities` (Array): Array of opportunity objects

**Returns:** (Object) Result object with success status and notification data

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
