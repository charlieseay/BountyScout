# BountyScout 🎯

Automated bug bounty opportunity finder and notifier.

## Features

- 🔍 Automatically scans multiple bug bounty platforms
- 🎯 Smart notifications with correct grammar ("Opportunity" vs "Opportunities")
- 📊 Tracks and filters bounty opportunities
- 🔔 Real-time alerts for new bounties

## Installation

```bash
npm install
```

## Usage

```javascript
const { createBountyNotification } = require('./src/utils/notificationHelper');

// Create a notification for new bounties
const bounties = [
  { title: 'XSS Vulnerability', reward: '$500', platform: 'HackerOne' },
  { title: 'SQL Injection', reward: '$1000', platform: 'Bugcrowd' },
  { title: 'CSRF Bug', reward: '$750', platform: 'Intigriti' }
];

const notification = createBountyNotification(bounties);
console.log(notification.title); // "🎯 Bounty Alert: 3 New Opportunities Found"
```

## Notification Format

The notification system automatically handles singular and plural forms:

- 1 bounty: "🎯 Bounty Alert: 1 New **Opportunity** Found"
- Multiple bounties: "🎯 Bounty Alert: 3 New **Opportunities** Found"

## Testing

```bash
npm test
```

## API Reference

### `formatNotificationTitle(count)`

Formats a notification title with the correct grammar based on the count.

**Parameters:**
- `count` (number): Number of opportunities found

**Returns:** String with formatted title

### `formatNotificationMessage(bounties)`

Formats a detailed message listing all bounties.

**Parameters:**
- `bounties` (Array): Array of bounty objects

**Returns:** String with formatted message

### `createBountyNotification(bounties)`

Creates a complete notification object.

**Parameters:**
- `bounties` (Array): Array of bounty objects

**Returns:** Object with title, message, count, and timestamp

### `isValidBounty(bounty)`

Validates a bounty object.

**Parameters:**
- `bounty` (Object): Bounty object to validate

**Returns:** Boolean indicating validity

### `filterValidBounties(bounties)`

Filters an array to include only valid bounties.

**Parameters:**
- `bounties` (Array): Array of bounty objects

**Returns:** Filtered array of valid bounties

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Bug Fixes

### Fixed: Typo in notification title

**Issue:** The notification title contained a typo: "Opportunityies" instead of "Opportunities"

**Solution:** Implemented a proper notification helper that:
- Correctly handles singular vs plural forms
- Uses "Opportunity" for count = 1
- Uses "Opportunities" for count ≠ 1
- Includes comprehensive error handling
- Provides consistent formatting across the application

**Files Changed:**
- Added `src/utils/notificationHelper.js` - Core notification formatting logic
- Added `tests/notificationHelper.test.js` - Comprehensive test suite
- Updated `README.md` - Documentation and usage examples