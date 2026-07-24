# BountyScout

A tool to scout and track bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Smart notification system with proper grammar handling
- 🔍 Automated scanning for new bounties
- 📊 Opportunity analytics and reporting

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');
const { formatBountyAlertTitle } = require('./src/utils/notificationFormatter');

// Send a bounty alert
await sendBountyAlert(12, opportunities);

// Format a notification title
const title = formatBountyAlertTitle(12);
console.log(title); // 🎯 Bounty Alert: 12 New Opportunities found
```

## Testing

```bash
npm test
```

## Notification Format

The notification system automatically handles singular and plural forms:
- Single opportunity: "🎯 Bounty Alert: 1 New Opportunity found"
- Multiple opportunities: "🎯 Bounty Alert: 12 New Opportunities found"

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
