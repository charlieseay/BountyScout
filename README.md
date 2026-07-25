# BountyScout

A tool to scout and notify about new bug bounty opportunities.

## Features

- 🎯 Real-time bounty alerts with proper grammar
- 📊 Track multiple bug bounty platforms
- 🔔 Customizable notifications
- ✅ Comprehensive error handling

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');
const { formatBountyAlertTitle } = require('./src/utils/notificationFormatter');

// Format a notification title
const title = formatBountyAlertTitle(15);
console.log(title); // 🎯 Bounty Alert: 15 New Opportunities found

// Send a bounty alert
const opportunities = [
  { id: 1, title: 'XSS Vulnerability', reward: 500 },
  { id: 2, title: 'SQL Injection', reward: 1000 }
];

await sendBountyAlert(opportunities);
```

## Testing

```bash
npm test
```

## API

### `formatBountyAlertTitle(count)`

Formats a notification title with proper pluralization.

**Parameters:**
- `count` (number): Number of new opportunities (must be non-negative)

**Returns:** String with formatted title

**Throws:** Error if count is not a non-negative number

### `sendBountyAlert(opportunities, notificationConfig)`

Sends a bounty alert notification.

**Parameters:**
- `opportunities` (Array): Array of opportunity objects
- `notificationConfig` (Object): Optional configuration object

**Returns:** Promise resolving to notification object

**Throws:** Error if opportunities is not an array

## Bug Fixes

### Fixed Typo in Notification Title

**Issue:** The notification title contained a typo: "Opportunityies" instead of "Opportunities"

**Solution:** 
- Created `notificationFormatter.js` utility to handle proper pluralization
- Implemented singular/plural logic ("Opportunity" vs "Opportunities")
- Added comprehensive error handling
- Included unit tests to prevent regression

## Contributing

Contributions are welcome! Please ensure all tests pass before submitting a PR.

## License

MIT
