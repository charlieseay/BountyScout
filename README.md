# BountyScout

A bug bounty opportunity tracking and notification system.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Automated notifications for new opportunities
- 🔍 Smart filtering and categorization
- 📊 Dashboard for opportunity management

## Installation

```bash
npm install
```

## Usage

### Notification Service

The notification service handles bounty alerts with proper grammar and formatting:

```javascript
const NotificationService = require('./src/services/notificationService');

const service = new NotificationService();

// Send alert for multiple opportunities
await service.sendBountyAlert(15, [
  { title: 'XSS Vulnerability', reward: '$500' },
  { title: 'SQL Injection', reward: '$1000' }
]);

// Send alert for single opportunity
await service.sendBountyAlert(1, [
  { title: 'CSRF Bug', reward: '$300' }
]);
```

### Notification Formatter

Utility for formatting notification titles:

```javascript
const { formatBountyAlertTitle } = require('./src/utils/notificationFormatter');

// Returns: "🎯 Bounty Alert: 15 New Opportunities found"
const title = formatBountyAlertTitle(15);

// Returns: "🎯 Bounty Alert: 1 New Opportunity found"
const singleTitle = formatBountyAlertTitle(1);
```

## Testing

```bash
npm test
```

## API

### NotificationService

#### `sendBountyAlert(count, opportunities, options)`

Sends a bounty alert notification.

**Parameters:**
- `count` (number): Number of new opportunities
- `opportunities` (Array): Array of opportunity objects
- `options` (Object): Additional notification options

**Returns:** Promise<Object> with success status and notification details

### formatBountyAlertTitle(count)

Formats a notification title with proper grammar.

**Parameters:**
- `count` (number): Number of opportunities

**Returns:** String with formatted title

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
