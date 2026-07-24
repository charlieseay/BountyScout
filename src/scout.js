const fs = require('fs');
const path = require('path');
const https = require('https');

const DATA_FILE = path.join(__dirname, '..', 'data', 'bounties.json');
const TEMP_FILE = path.join(__dirname, '..', 'data', 'new-bounties.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Load existing bounties
function loadExistingBounties() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading existing bounties:', error.message);
  }
  return { bounties: [], lastChecked: null };
}

// Save bounties to file
function saveBounties(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    console.log('Bounties saved successfully');
  } catch (error) {
    console.error('Error saving bounties:', error.message);
  }
}

// Save new bounties to temp file
function saveNewBounties(bounties) {
  try {
    fs.writeFileSync(TEMP_FILE, JSON.stringify(bounties, null, 2));
    console.log(`Saved ${bounties.length} new bounties to temp file`);
  } catch (error) {
    console.error('Error saving new bounties:', error.message);
  }
}

// Make HTTPS request
function makeRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (error) {
          reject(new Error('Failed to parse response'));
        }
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    req.end();
  });
}

// Search GitHub for bounty issues
async function searchGitHubBounties() {
  const queries = [
    'label:bounty is:issue is:open',
    'label:"bug bounty" is:issue is:open',
    'label:reward is:issue is:open',
    'bounty in:title is:issue is:open',
    'reward in:title is:issue is:open'
  ];
  
  const allIssues = new Set();
  const token = process.env.GITHUB_TOKEN;
  
  for (const query of queries) {
    try {
      const url = `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&sort=created&order=desc&per_page=50`;
      
      const options = {
        headers: {
          'User-Agent': 'BountyScout',
          'Accept': 'application/vnd.github.v3+json'
        }
      };
      
      if (token) {
        options.headers['Authorization'] = `token ${token}`;
      }
      
      console.log(`Searching: ${query}`);
      const response = await makeRequest(url, options);
      
      if (response.items) {
        response.items.forEach(issue => {
          allIssues.add(JSON.stringify({
            id: issue.id,
            title: issue.title,
            url: issue.html_url,
            repository: issue.repository_url.replace('https://api.github.com/repos/', ''),
            state: issue.state,
            created_at: issue.created_at,
            updated_at: issue.updated_at,
            labels: issue.labels.map(l => l.name),
            body: issue.body ? issue.body.substring(0, 500) : ''
          }));
        });
      }
      
      // Rate limiting delay
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`Error searching with query "${query}":`, error.message);
    }
  }
  
  return Array.from(allIssues).map(item => JSON.parse(item));
}

// Main function
async function main() {
  console.log('Starting Bounty Scout...');
  
  const existingData = loadExistingBounties();
  const existingIds = new Set(existingData.bounties.map(b => b.id));
  
  console.log(`Loaded ${existingIds.size} existing bounties`);
  
  const allBounties = await searchGitHubBounties();
  console.log(`Found ${allBounties.length} total bounties`);
  
  const newBounties = allBounties.filter(bounty => !existingIds.has(bounty.id));
  console.log(`Found ${newBounties.length} new bounties`);
  
  if (newBounties.length > 0) {
    saveNewBounties(newBounties);
    
    // Update the main data file
    const updatedData = {
      bounties: [...existingData.bounties, ...newBounties],
      lastChecked: new Date().toISOString()
    };
    saveBounties(updatedData);
  } else {
    // Still update last checked time
    existingData.lastChecked = new Date().toISOString();
    saveBounties(existingData);
    saveNewBounties([]);
  }
  
  console.log('Bounty Scout completed successfully');
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});