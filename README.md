# BountyScout

A tool to scout and notify about new bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity alerts
- 📊 Track multiple bounty platforms
- 🔔 Customizable notifications
- ✅ Proper grammar in notifications (Opportunity vs Opportunities)

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');
const { formatBountyNotification } = require('./src/utils/notificationFormatter');

// Send a bounty alert
await sendBountyAlert(8);
// Output: 🎯 Bounty Alert: 8 New Opportunities found

// Format a notification message
const message = formatBountyNotification(1);
// Output: 🎯 Bounty Alert: 1 New Opportunity found
```

## Testing

```bash
npm test
```

## API

### `formatBountyNotification(count)`

Formats a bounty notification message with proper grammar.

**Parameters:**
- `count` (number): Number of new opportunities found

**Returns:** (string) Formatted notification message

**Throws:** Error if count is not a non-negative number

### `sendBountyAlert(count, options)`

Sends a bounty alert notification.

**Parameters:**
- `count` (number): Number of new opportunities
- `options` (Object): Optional configuration
  - `channels` (Array): Array of notification channels

**Returns:** Promise<string> The formatted message

## Bug Fixes

- Fixed typo in notification: "Opportunityies" → "Opportunities"
- Added proper singular/plural handling
- Added input validation and error handling
- Added comprehensive test coverage

## License

MIT
