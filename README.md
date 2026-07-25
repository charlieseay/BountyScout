# BountyScout 🎯

A tool to scout and track bug bounty opportunities.

## Features

- 🔍 Automated bounty opportunity discovery
- 📬 Smart notifications for new opportunities
- 📊 Track and manage bounty programs

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyNotification } = require('./src/services/notificationService');

// Send notification for new opportunities
await sendBountyNotification(15);
// Output: "🎯 Bounty Alert: 15 New Opportunities found"
```

## Testing

```bash
npm test
```

## Notification Format

Notifications are automatically formatted with proper grammar:
- Single opportunity: "🎯 Bounty Alert: 1 New Opportunity found"
- Multiple opportunities: "🎯 Bounty Alert: 15 New Opportunities found"

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
