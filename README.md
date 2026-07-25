# BountyScout

A tool to scout and track bug bounty opportunities.

## Features

- 🎯 Real-time bounty alerts with proper grammar
- 📊 Track multiple bounty platforms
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
  {
    id: '1',
    title: 'XSS Vulnerability',
    platform: 'HackerOne',
    reward: '$500',
    url: 'https://example.com/bounty/1'
  }
];

await sendBountyAlert(opportunities);
```

## Testing

```bash
npm test
```

## Bug Fixes

### Fixed Typo in Notification Title

**Issue:** The notification title contained a typo: "Opportunityies" instead of "Opportunities"

**Fix:** 
- Created `notificationFormatter.js` utility to properly format notification titles
- Implemented singular/plural handling ("Opportunity" vs "Opportunities")
- Added comprehensive error handling and validation
- Included full test coverage

## API Reference

### `formatBountyAlertTitle(count)`

Formats a bounty alert notification title with proper grammar.

**Parameters:**
- `count` (number): Number of new opportunities found

**Returns:** (string) Formatted notification title

**Throws:** Error if count is not a non-negative number

### `sendBountyAlert(opportunities, notificationConfig)`

Sends a bounty alert notification.

**Parameters:**
- `opportunities` (Array): Array of opportunity objects
- `notificationConfig` (Object): Optional configuration
  - `console` (boolean): Whether to log to console (default: true)

**Returns:** (Object) Notification object with title, body, data, and timestamp

**Throws:** Error if opportunities is not an array

## License

MIT
