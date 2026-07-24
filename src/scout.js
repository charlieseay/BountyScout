const fs = require('fs');
const path = require('path');
const https = require('https');

const PLATFORMS = [
  {
    name: 'HackerOne',
    url: 'https://hackerone.com/opportunities/all',
    type: 'bug_bounty'
  },
  {
    name: 'Bugcrowd',
    url: 'https://bugcrowd.com/programs',
    type: 'bug_bounty'
  },
  {
    name: 'Intigriti',
    url: 'https://www.intigriti.com/programs',
    type: 'bug_bounty'
  },
  {
    name: 'YesWeHack',
    url: 'https://www.yeswehack.com/programs',
    type: 'bug_bounty'
  }
];

const DATA_DIR = path.join(__dirname, '..', 'data');
const BOUNTIES_FILE = path.join(DATA_DIR, 'bounties.json');
const NEW_BOUNTIES_FILE = path.join(DATA_DIR, 'new-bounties.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Mock function to simulate fetching bounties
// In production, this would make actual API calls or web scraping
function fetchBounties() {
  const mockBounties = [];
  const bountyCount = Math.floor(Math.random() * 20) + 5; // 5-25 bounties
  
  for (let i = 0; i < bountyCount; i++) {
    const platform = PLATFORMS[Math.floor(Math.random() * PLATFORMS.length)];
    mockBounties.push({
      id: `bounty-${Date.now()}-${i}`,
      title: `${platform.name} Program ${i + 1}`,
      platform: platform.name,
      url: `${platform.url}/${i + 1}`,
      reward: `$${(Math.random() * 10000 + 500).toFixed(0)}`,
      type: platform.type,
      discovered: new Date().toISOString()
    });
  }
  
  return mockBounties;
}

function loadPreviousBounties() {
  try {
    if (fs.existsSync(BOUNTIES_FILE)) {
      const data = fs.readFileSync(BOUNTIES_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading previous bounties:', error.message);
  }
  return [];
}

function saveBounties(bounties) {
  try {
    fs.writeFileSync(BOUNTIES_FILE, JSON.stringify(bounties, null, 2));
    console.log(`Saved ${bounties.length} bounties to ${BOUNTIES_FILE}`);
  } catch (error) {
    console.error('Error saving bounties:', error.message);
    throw error;
  }
}

function saveNewBounties(newBounties) {
  try {
    fs.writeFileSync(NEW_BOUNTIES_FILE, JSON.stringify(newBounties, null, 2));
    console.log(`Saved ${newBounties.length} new bounties to ${NEW_BOUNTIES_FILE}`);
  } catch (error) {
    console.error('Error saving new bounties:', error.message);
    throw error;
  }
}

function findNewBounties(currentBounties, previousBounties) {
  const previousIds = new Set(previousBounties.map(b => b.id));
  return currentBounties.filter(bounty => !previousIds.has(bounty.id));
}

async function main() {
  try {
    console.log('Starting Bounty Scout...');
    console.log(`Checking ${PLATFORMS.length} platforms for new opportunities...`);
    
    // Fetch current bounties
    const currentBounties = fetchBounties();
    console.log(`Found ${currentBounties.length} total bounties`);
    
    // Load previous bounties
    const previousBounties = loadPreviousBounties();
    console.log(`Loaded ${previousBounties.length} previous bounties`);
    
    // Find new bounties
    const newBounties = findNewBounties(currentBounties, previousBounties);
    console.log(`Discovered ${newBounties.length} new bounties`);
    
    // Save all current bounties
    saveBounties(currentBounties);
    
    // Save new bounties for issue creation
    saveNewBounties(newBounties);
    
    console.log('Bounty Scout completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error in Bounty Scout:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { fetchBounties, findNewBounties };