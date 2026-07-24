# BountyScout

A tool to scout and track bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Notification system for new opportunities
- 🔍 Advanced filtering and search capabilities

## Installation

```bash
npm install
```

## Usage

```javascript
const NotificationService = require('./src/services/notificationService');

const notificationService = new NotificationService();

// Send a bounty alert
await notificationService.sendBountyAlert(12);
// Output: 🎯 Bounty Alert: 12 New Opportunities found

// Format an alert message
const message = notificationService.formatAlert(5);
console.log(message);
// Output: 🎯 Bounty Alert: 5 New Opportunities found
```

## Testing

```bash
npm test
```

## API Reference

### NotificationService

#### `sendBountyAlert(count, options)`

Sends a bounty alert notification.

- `count` (number): Number of new opportunities found
- `options` (object, optional): Additional notification options
- Returns: Promise<Object> with notification result

#### `formatAlert(count)`

Formats a bounty alert message without sending.

- `count` (number): Number of new opportunities found
- Returns: string with formatted message

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
