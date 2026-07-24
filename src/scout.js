const fs = require('fs');
const path = require('path');
const https = require('https');

const DATA_FILE = path.join(__dirname, '..', 'data', 'bounties.json');
const PLATFORMS = [
  {
    name: 'HackerOne',
    url: 'https://api.hackerone.com/v1/hackers/opportunities',
    parser: parseHackerOne
  }
];

function httpsGet(url, headers = {}) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': 'BountyScout/1.0',
        ...headers
      }
    };

    https.get(url, options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            resolve(data);
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${data}`));
        }
      });
    }).on('error', reject);
  });
}

function parseHackerOne(data) {
  // Mock parser - adapt based on actual API response
  if (!data || !data.data) return [];
  
  return data.data.map(item => ({
    id: item.id,
    title: item.attributes?.name || 'Untitled',
    platform: 'HackerOne',
    url: item.attributes?.url || '',
    reward: item.attributes?.bounty_range || 'N/A',
    timestamp: new Date().toISOString()
  }));
}

function loadExistingBounties() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(content);
    }
  } catch (error) {
    console.error('Error loading existing bounties:', error.message);
  }
  return { bounties: [], lastChecked: null };
}

function saveBounties(data) {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error saving bounties:', error.message);
    throw error;
  }
}

function findNewBounties(existing, current) {
  const existingIds = new Set(existing.map(b => b.id));
  return current.filter(b => !existingIds.has(b.id));
}

async function scoutBounties() {
  console.log('Starting bounty scout...');
  
  const existingData = loadExistingBounties();
  const allCurrentBounties = [];
  
  // Fetch from all platforms
  for (const platform of PLATFORMS) {
    try {
      console.log(`Fetching from ${platform.name}...`);
      const data = await httpsGet(platform.url);
      const bounties = platform.parser(data);
      allCurrentBounties.push(...bounties);
      console.log(`Found ${bounties.length} bounties on ${platform.name}`);
    } catch (error) {
      console.error(`Error fetching from ${platform.name}:`, error.message);
    }
  }
  
  // Find new bounties
  const newBounties = findNewBounties(existingData.bounties, allCurrentBounties);
  
  console.log(`Found ${newBounties.length} new bounties`);
  
  // Save results
  const updatedData = {
    bounties: allCurrentBounties,
    lastChecked: new Date().toISOString(),
    newBounties: newBounties
  };
  
  saveBounties(updatedData);
  
  return {
    total: allCurrentBounties.length,
    new: newBounties.length,
    bounties: newBounties
  };
}

if (require.main === module) {
  scoutBounties()
    .then(result => {
      console.log('Scout completed successfully');
      console.log(`Total bounties: ${result.total}`);
      console.log(`New bounties: ${result.new}`);
      process.exit(0);
    })
    .catch(error => {
      console.error('Scout failed:', error);
      process.exit(1);
    });
}

module.exports = { scoutBounties };