# BountyScout

A tool to scout and notify about new bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Multi-channel notifications (Email, Slack, Webhook)
- 🔔 Customizable alert messages
- 📊 Opportunity statistics

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');
const { formatBountyNotification } = require('./src/utils/notificationFormatter');

// Format a notification message
const message = formatBountyNotification(15);
console.log(message); // 🎯 Bounty Alert: 15 New Opportunities found

// Send notifications
await sendBountyAlert(15, {
  email: 'your@email.com',
  webhook: 'https://your-webhook-url.com',
  slack: 'https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK'
});
```

## Configuration

Configure notification channels in your environment or configuration file:

```javascript
const notificationOptions = {
  email: process.env.NOTIFICATION_EMAIL,
  webhook: process.env.WEBHOOK_URL,
  slack: process.env.SLACK_WEBHOOK_URL
};
```

## Testing

```bash
npm test
```

## API

### `formatBountyNotification(count)`

Formats a bounty alert notification message.

- **Parameters:**
  - `count` (number): Number of new opportunities (must be non-negative)
- **Returns:** (string) Formatted notification message
- **Throws:** Error if count is not a non-negative number

### `sendBountyAlert(opportunityCount, options)`

Sends bounty alert notifications through configured channels.

- **Parameters:**
  - `opportunityCount` (number): Number of new opportunities
  - `options` (Object): Notification options
    - `email` (string): Email address for notifications
    - `webhook` (string): Webhook URL for notifications
    - `slack` (string): Slack webhook URL for notifications
- **Returns:** Promise<Object> with notification results

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
