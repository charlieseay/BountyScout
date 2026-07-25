# BountyScout

A tool to scout and notify about new bounty opportunities.

## Features

- 🎯 Real-time bounty tracking
- 📧 Instant notifications for new opportunities
- 🔍 Smart filtering and search
- 📊 Analytics and reporting

## Installation

```bash
npm install
```

## Usage

```javascript
const BountyNotifier = require('./src/services/bountyNotifier');

const notifier = new BountyNotifier();

// Notify about new bounties
const bounties = [
  { id: 1, title: 'Bug Fix', amount: 100 },
  { id: 2, title: 'Feature Request', amount: 200 },
  { id: 3, title: 'Security Audit', amount: 500 }
];

await notifier.notifyNewBounties(bounties);
// Output: 🎯 Bounty Alert: 3 New Opportunities Found
```

## Testing

```bash
npm test
```

## API

### BountyNotifier

#### `notifyNewBounties(bounties)`

Sends notifications for new bounty opportunities.

- **Parameters:**
  - `bounties` (Array): Array of bounty objects
- **Returns:** Promise<Object> - Notification result

#### `getLastNotificationTime()`

Returns the timestamp of the last notification sent.

- **Returns:** Date|null

#### `clearQueue()`

Clears the notification queue.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
