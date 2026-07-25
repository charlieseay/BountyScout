# BountyScout

A tool for tracking and alerting on new bug bounty opportunities.

## Features

- 🎯 Real-time bounty alerts
- 📧 Notification system with proper grammar
- 🔔 Browser notifications support
- ✅ Comprehensive error handling
- 🧪 Full test coverage

## Installation

```bash
npm install
```

## Usage

```javascript
const NotificationService = require('./src/services/notificationService');
const { formatBountyAlertTitle } = require('./src/utils/notificationHelper');

// Create notification service
const notificationService = new NotificationService();

// Subscribe to notifications
notificationService.subscribe((notification) => {
  console.log(notification.title);
  // Output: 🎯 Bounty Alert: 3 New Opportunities found
});

// Send bounty alert
const opportunities = [
  { id: 1, title: 'XSS Vulnerability', reward: '$500' },
  { id: 2, title: 'SQL Injection', reward: '$1000' },
  { id: 3, title: 'CSRF Attack', reward: '$750' }
];

await notificationService.sendBountyAlert(3, opportunities);
```

## API

### NotificationHelper

#### `formatBountyAlertTitle(count)`
Formats a bounty alert title with proper grammar.

**Parameters:**
- `count` (number): Number of new opportunities

**Returns:** String with formatted title

**Example:**
```javascript
formatBountyAlertTitle(1); // "🎯 Bounty Alert: 1 New Opportunity found"
formatBountyAlertTitle(3); // "🎯 Bounty Alert: 3 New Opportunities found"
```

#### `createBountyNotification(count, opportunities)`
Creates a notification object for bounty alerts.

**Parameters:**
- `count` (number): Number of new opportunities
- `opportunities` (Array): Array of opportunity objects

**Returns:** Notification object with title, count, opportunities, and timestamp

#### `fixTypos(message)`
Fixes common typos in notification messages.

**Parameters:**
- `message` (string): The message to fix

**Returns:** Corrected message string

### NotificationService

#### `subscribe(callback)`
Subscribe to bounty alert notifications.

**Parameters:**
- `callback` (Function): Function to call when notification is sent

#### `unsubscribe(callback)`
Unsubscribe from bounty alert notifications.

**Parameters:**
- `callback` (Function): Function to remove from subscribers

#### `sendBountyAlert(count, opportunities)`
Send a bounty alert notification to all subscribers.

**Parameters:**
- `count` (number): Number of new opportunities
- `opportunities` (Array): Array of opportunity objects

**Returns:** Promise that resolves to notification object

#### `sendBrowserNotification(notification)`
Send a browser notification if supported.

**Parameters:**
- `notification` (Object): Notification object

## Testing

```bash
npm test
```

## Fix Details

This fix addresses the typo "Opportunityies" in bounty alert notifications:

- ✅ Fixed typo: "Opportunityies" → "Opportunities"
- ✅ Implemented proper singular/plural handling
- ✅ Added comprehensive error handling
- ✅ Created reusable notification utilities
- ✅ Added full test coverage
- ✅ Follows best practices for production code

## Contributing

Contributions are welcome! Please ensure all tests pass before submitting a PR.

## License

MIT