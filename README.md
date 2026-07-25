# BountyScout 🎯

Automated bounty opportunity scout and notification system.

## Features

- 🔍 Automatically scouts for new bounty opportunities
- 📧 Sends notifications when new opportunities are found
- 🎯 Properly formatted alerts with correct grammar
- 📊 Supports multiple bounty platforms

## Installation

```bash
npm install
```

## Usage

```javascript
const NotificationService = require('./src/services/notificationService');
const { formatBountyAlertTitle } = require('./src/utils/notificationFormatter');

// Create notification service
const notificationService = new NotificationService();

// Send bounty alert
const opportunities = [
  { title: 'Bug Bounty Program', reward: '$500', platform: 'HackerOne' },
  { title: 'Security Research', reward: '$1000', platform: 'Bugcrowd' }
];

await notificationService.sendBountyAlert(opportunities.length, opportunities);

// Format notification title
const title = formatBountyAlertTitle(15); // "🎯 Bounty Alert: 15 New Opportunities found"
```

## Testing

```bash
npm test
```

## Fix Details

This fix addresses the typo in notification titles where "Opportunityies" was incorrectly spelled. The implementation now:

1. ✅ Correctly pluralizes "Opportunity" to "Opportunities"
2. ✅ Handles singular case (1 Opportunity) vs plural (N Opportunities)
3. ✅ Includes comprehensive error handling
4. ✅ Provides full test coverage
5. ✅ Follows production-ready code standards

## API Reference

### `formatBountyAlertTitle(count)`

Formats a bounty alert title with proper grammar.

- **Parameters:**
  - `count` (number): Number of new opportunities
- **Returns:** (string) Formatted notification title
- **Throws:** Error if count is not a non-negative number

### `NotificationService.sendBountyAlert(opportunityCount, opportunities)`

Sends a bounty alert notification.

- **Parameters:**
  - `opportunityCount` (number): Number of new opportunities
  - `opportunities` (Array): Array of opportunity objects
- **Returns:** Promise<Object> Notification result

## License

MIT
