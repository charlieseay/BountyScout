# BountyScout

A tool to scout and track bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Notification alerts for new opportunities
- 🔍 Advanced filtering and search capabilities

## Installation

```bash
npm install
```

## Usage

```javascript
const notificationService = require('./src/services/notificationService');

// Send a bounty alert
await notificationService.sendBountyAlert(15);
// Output: 🎯 Bounty Alert: 15 New Opportunities found

// Format a message
const message = notificationService.formatMessage(1);
// Output: 🎯 Bounty Alert: 1 New Opportunity found
```

## Testing

```bash
npm test
```

## API

### NotificationService

#### `sendBountyAlert(count, options)`

Sends a bounty alert notification.

- `count` (number): Number of new opportunities found
- `options` (Object): Additional notification options
- Returns: Promise<Object> with notification result

#### `formatMessage(count)`

Formats a notification message without sending.

- `count` (number): Number of new opportunities found
- Returns: String with formatted message

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
