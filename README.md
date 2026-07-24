# BountyScout

A tool for tracking and notifying about new bug bounty opportunities.

## Features

- 🎯 Real-time bounty opportunity tracking
- 📧 Smart notification system with proper pluralization
- 🔍 Multi-platform support (HackerOne, Bugcrowd, etc.)
- ✅ Comprehensive error handling

## Installation

```bash
npm install
```

## Usage

```javascript
const NotificationService = require('./src/services/notificationService');
const { formatBountyNotification } = require('./src/utils/notificationFormatter');

// Create notification service
const notificationService = new NotificationService();

// Send bounty alert
const opportunities = [
  {
    title: 'XSS Vulnerability',
    platform: 'HackerOne',
    reward: '$500',
    url: 'https://example.com/bounty/1'
  }
];

await notificationService.sendBountyAlert(opportunities.length, opportunities);

// Format notification message
const message = formatBountyNotification(13);
console.log(message); // "🎯 Bounty Alert: 13 New Opportunities found"
```

## Testing

```bash
npm test
```

## API

### NotificationService

#### `sendBountyAlert(opportunityCount, opportunities)`

Sends a bounty alert notification.

- `opportunityCount` (number): Number of new opportunities found
- `opportunities` (Array): Array of opportunity objects
- Returns: Promise<Object> with notification result

#### `formatOpportunityDetails(opportunity)`

Formats opportunity details for display.

- `opportunity` (Object): Opportunity object with title, platform, reward, url
- Returns: Formatted string

### formatBountyNotification(count)

Formats notification messages with proper pluralization.

- `count` (number): Number of opportunities
- Returns: Formatted notification string

## Bug Fixes

### Fixed: Typo in notification message

**Issue:** The notification message contained a typo: "Opportunityies" instead of "Opportunities"

**Solution:** 
- Implemented proper pluralization logic
- Added comprehensive test coverage
- Created reusable notification formatting utilities
- Added error handling for edge cases

## License

MIT
