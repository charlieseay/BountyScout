# BountyScout

A tool to scout and notify about new bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Automated notifications for new opportunities
- 🔍 Smart filtering and categorization
- 📊 Opportunity analytics and reporting

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');

// Send alert for new opportunities
await sendBountyAlert(15, opportunities);
```

## Notification Format

The notification system automatically formats alerts with proper grammar:
- Single opportunity: "🎯 Bounty Alert: 1 New Opportunity found"
- Multiple opportunities: "🎯 Bounty Alert: 15 New Opportunities found"

## Testing

```bash
npm test
```

## API

### `formatBountyAlertTitle(count)`

Formats a notification title based on the number of opportunities.

**Parameters:**
- `count` (number): Number of new opportunities (must be non-negative)

**Returns:** Formatted notification title string

**Throws:** Error if count is not a non-negative number

### `sendBountyAlert(opportunityCount, opportunities)`

Sends a bounty alert notification.

**Parameters:**
- `opportunityCount` (number): Number of new opportunities
- `opportunities` (Array, optional): Array of opportunity objects

**Returns:** Promise resolving to notification result object

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
