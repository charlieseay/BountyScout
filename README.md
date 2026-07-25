# BountyScout

A tool to scout and notify about new bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Smart notification system with proper pluralization
- 🔍 Automated bounty discovery
- 📊 Opportunity management

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');
const { formatBountyAlertTitle } = require('./src/utils/notificationFormatter');

// Send a bounty alert
const opportunities = [
  { title: 'Bug Bounty Program', reward: '$500' },
  { title: 'Security Audit', reward: '$1000' }
];

await sendBountyAlert(opportunities.length, opportunities);

// Format a notification title
const title = formatBountyAlertTitle(15);
console.log(title); // 🎯 Bounty Alert: 15 New Opportunities found
```

## Testing

```bash
npm test
```

## Fix Details

This fix addresses the typo in the notification title where "Opportunityies" was incorrectly spelled. The implementation includes:

1. **Proper Pluralization**: Correctly handles singular ("Opportunity") and plural ("Opportunities") forms
2. **Input Validation**: Ensures count is a valid non-negative number
3. **Error Handling**: Gracefully handles edge cases and invalid inputs
4. **Comprehensive Tests**: Full test coverage for all scenarios
5. **Modular Design**: Separated concerns between formatting and notification logic

## API

### `formatBountyAlertTitle(count)`

Formats a bounty alert notification title with proper pluralization.

- **Parameters:**
  - `count` (number): Number of new opportunities (must be non-negative)
- **Returns:** (string) Formatted notification title
- **Throws:** Error if count is not a valid non-negative number

### `sendBountyAlert(opportunityCount, opportunities)`

Sends a bounty alert notification.

- **Parameters:**
  - `opportunityCount` (number): Number of new opportunities
  - `opportunities` (Array): Array of opportunity objects (optional)
- **Returns:** Promise<Object> Result object with success status, title, and count

## Contributing

Contributions are welcome! Please ensure all tests pass before submitting a PR.

## License

MIT
