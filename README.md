# BountyScout

A tool to scout and track bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Notification alerts for new opportunities
- 🔍 Advanced filtering and search
- 📊 Analytics and reporting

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
console.log(title); // "🎯 Bounty Alert: 15 New Opportunities found"

// Send a bounty alert
const opportunities = [
  { id: 1, title: 'XSS Vulnerability', reward: '$500' },
  { id: 2, title: 'SQL Injection', reward: '$1000' }
];

await sendBountyAlert(opportunities, {
  onNotify: async (notification) => {
    // Your custom notification logic
    console.log(notification);
  }
});
```

## Testing

```bash
npm test
```

## API

### `formatBountyAlertTitle(count)`

Formats a bounty alert notification title with proper grammar.

- **Parameters:**
  - `count` (number): Number of new opportunities found
- **Returns:** Formatted notification title string
- **Throws:** Error if count is not a non-negative number

### `sendBountyAlert(opportunities, options)`

Sends a bounty alert notification.

- **Parameters:**
  - `opportunities` (Array): Array of opportunity objects
  - `options` (Object): Configuration options
    - `onNotify` (Function): Callback function for custom notification handling
- **Returns:** Promise resolving to notification object

## Bug Fixes

### Fixed Typo in Notification Title

- **Issue:** Notification title contained typo "Opportunityies" instead of "Opportunities"
- **Fix:** Implemented proper singular/plural handling in `formatBountyAlertTitle` function
- **Files Changed:**
  - `src/utils/notificationFormatter.js` - Core formatting logic
  - `src/services/notificationService.js` - Notification service integration
  - `tests/notificationFormatter.test.js` - Unit tests for formatter
  - `tests/notificationService.test.js` - Unit tests for service

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
