# BountyScout

A tool for tracking and notifying about new bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Automated notifications with proper grammar
- 🔍 Smart filtering and categorization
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

// Format a notification message
const message = formatBountyNotification(1);
// Output: 🎯 Bounty Alert: 1 New Opportunity found
```

## Testing

```bash
npm test
```

## API Reference

### `formatBountyNotification(count)`

Formats a bounty notification message with proper singular/plural grammar.

**Parameters:**
- `count` (number): Number of new opportunities (must be non-negative)

**Returns:** (string) Formatted notification message

**Example:**
```javascript
formatBountyNotification(12); // "🎯 Bounty Alert: 12 New Opportunities found"
formatBountyNotification(1);  // "🎯 Bounty Alert: 1 New Opportunity found"
```

### `NotificationService`

Service class for managing bounty alert notifications.

#### `sendBountyAlert(opportunityCount, options)`

Sends a bounty alert notification.

**Parameters:**
- `opportunityCount` (number): Number of new opportunities
- `options` (Object): Additional notification options (optional)

**Returns:** Promise<Object> Notification result

#### `sendBatchAlerts(counts)`

Sends multiple bounty alerts in batch.

**Parameters:**
- `counts` (Array<number>): Array of opportunity counts

**Returns:** Promise<Array<Object>> Array of notification results

## Bug Fixes

### Fixed Typo in Notification Message

**Issue:** The notification message contained a typo: "Opportunityies" instead of "Opportunities"

**Fix:** 
- Created `notificationFormatter.js` utility with proper singular/plural handling
- Implemented `NotificationService` for consistent notification formatting
- Added comprehensive test coverage
- Proper grammar: "Opportunity" (singular) vs "Opportunities" (plural)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
