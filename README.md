# BountyScout 🎯

Automated bug bounty opportunity finder and notification system.

## Features

- 🔍 Automatically scouts for new bug bounty opportunities
- 🎯 Smart notification system with proper pluralization
- 📊 Tracks and reports new opportunities
- 🔔 Customizable alert system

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
  { title: 'XSS Vulnerability', reward: '$500' },
  { title: 'SQL Injection', reward: '$1000' }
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

## API

### `formatBountyAlertTitle(count)`

Formats a bounty alert notification title with proper pluralization.

**Parameters:**
- `count` (number): Number of new opportunities found

**Returns:** String with formatted title

**Example:**
```javascript
formatBountyAlertTitle(1);  // "🎯 Bounty Alert: 1 New Opportunity found"
formatBountyAlertTitle(15); // "🎯 Bounty Alert: 15 New Opportunities found"
```

### `sendBountyAlert(opportunityCount, opportunities)`

Sends a bounty alert notification.

**Parameters:**
- `opportunityCount` (number): Number of new opportunities
- `opportunities` (Array): Array of opportunity objects (optional)

**Returns:** Promise resolving to notification result

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
