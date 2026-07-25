# BountyScout

A tool to scout and track bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Email and webhook notifications
- 🔍 Advanced filtering and search
- 📊 Analytics and reporting

## Installation

```bash
npm install
```

## Usage

```javascript
const { sendBountyAlert } = require('./src/services/notificationService');

// Send a bounty alert
await sendBountyAlert(12, {
  email: 'user@example.com',
  webhook: 'https://hooks.example.com/bounty'
});
```

## Notification Format

Notifications are formatted as:
- Single opportunity: `🎯 Bounty Alert: 1 New Opportunity found`
- Multiple opportunities: `🎯 Bounty Alert: X New Opportunities found`

## Testing

```bash
npm test
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
