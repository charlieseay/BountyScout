# BountyScout

A tool to scout and notify about new bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Automated notifications for new opportunities
- 🔍 Smart filtering and categorization
- 📊 Opportunity analytics

## Installation

```bash
npm install
```

## Usage

```javascript
const NotificationService = require('./src/services/notificationService');
const { formatBountyNotification } = require('./src/utils/notificationFormatter');

// Create notification service
const notifier = new NotificationService();

// Send bounty alert
await notifier.sendBountyAlert(12, opportunities);

// Format notification title
const title = formatBountyNotification(12);
console.log(title); // "🎯 Bounty Alert: 12 New Opportunities found"
```

## Testing

```bash
npm test
```

## API

### `formatBountyNotification(count)`

Formats a bounty notification title with proper grammar.

- **Parameters:**
  - `count` (number): Number of new opportunities
- **Returns:** (string) Formatted notification title
- **Throws:** Error if count is not a non-negative number

### `NotificationService`

Service for managing bounty notifications.

#### `sendBountyAlert(opportunityCount, opportunities)`

Sends a bounty alert notification.

- **Parameters:**
  - `opportunityCount` (number): Number of new opportunities
  - `opportunities` (Array): Array of opportunity objects
- **Returns:** Promise<Object> Notification result

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
