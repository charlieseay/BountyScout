# BountyScout

A tool to scout and track bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Multi-channel notifications (Email, Slack, Discord)
- 🔍 Smart filtering and search
- 📊 Analytics and reporting

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');
const { formatBountyAlert } = require('./src/utils/notificationFormatter');

// Format a bounty alert message
const message = formatBountyAlert(12);
console.log(message); // 🎯 Bounty Alert: 12 New Opportunities found

// Send notifications
await sendBountyAlert(12, {
  email: { to: 'user@example.com' },
  slack: { webhook: 'https://hooks.slack.com/...' },
  discord: { webhook: 'https://discord.com/api/webhooks/...' }
});
```

## Testing

```bash
npm test
```

## API Reference

### `formatBountyAlert(count)`

Formats a bounty alert message with proper grammar.

**Parameters:**
- `count` (number): Number of new opportunities found

**Returns:** (string) Formatted notification message

**Example:**
```javascript
formatBountyAlert(1);  // "🎯 Bounty Alert: 1 New Opportunity found"
formatBountyAlert(12); // "🎯 Bounty Alert: 12 New Opportunities found"
```

### `sendBountyAlert(opportunityCount, options)`

Sends bounty alert notifications through configured channels.

**Parameters:**
- `opportunityCount` (number): Number of new opportunities
- `options` (Object): Notification configuration
  - `email` (Object): Email configuration
  - `slack` (Object): Slack configuration
  - `discord` (Object): Discord configuration

**Returns:** (Promise<Object>) Notification result

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
