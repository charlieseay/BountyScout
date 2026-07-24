# BountyScout

A tool for tracking and notifying about new bounty opportunities.

## Features

- 🎯 Real-time bounty tracking
- 📧 Smart notifications with proper grammar
- 🔍 Advanced filtering and search
- 📊 Analytics and reporting

## Installation

```bash
npm install
```

## Usage

```javascript
const NotificationService = require('./src/services/notificationService');
const { formatBountyNotification } = require('./src/utils/notificationFormatter');

// Create notification service
const notificationService = new NotificationService();

// Send a bounty alert
await notificationService.sendBountyAlert(12);
// Output: 🎯 Bounty Alert: 12 New Opportunities found

// Format notification message directly
const message = formatBountyNotification(1);
console.log(message);
// Output: 🎯 Bounty Alert: 1 New Opportunity found
```

## Testing

```bash
npm test
```

## Notification Format

The notification system automatically handles singular and plural forms:

- **Singular**: `🎯 Bounty Alert: 1 New Opportunity found`
- **Plural**: `🎯 Bounty Alert: 12 New Opportunities found`

## API Reference

### `formatBountyNotification(count)`

Formats a bounty notification message with proper grammar.

**Parameters:**
- `count` (number): Number of new opportunities (must be non-negative)

**Returns:**
- (string): Formatted notification message

**Throws:**
- Error if count is not a non-negative number

### `NotificationService.sendBountyAlert(count, options)`

Sends a bounty alert notification.

**Parameters:**
- `count` (number): Number of new opportunities
- `options` (Object): Additional notification options (optional)

**Returns:**
- Promise<Object>: Notification result with success status, message, and timestamp

### `NotificationService.sendBatchAlerts(counts)`

Sends multiple bounty alerts in batch.

**Parameters:**
- `counts` (Array<number>): Array of opportunity counts

**Returns:**
- Promise<Array<Object>>: Array of notification results

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
