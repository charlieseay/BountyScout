const axios = require('axios');
const fs = require('fs').promises;
const path = require('path');

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const NOTIFICATION_WEBHOOK = process.env.NOTIFICATION_WEBHOOK;
const DATA_FILE = path.join(__dirname, '../data/bounties.json');
const SEARCH_QUERIES = [
  'label:bounty state:open',
  'label:"bug bounty" state:open',
  'label:reward state:open',
  'label:"good first issue" label:bounty state:open'
];

const headers = {
  'Authorization': `token ${GITHUB_TOKEN}`,
  'Accept': 'application/vnd.github.v3+json',
  'User-Agent': 'BountyScout'
};

async function loadExistingBounties() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return { bounties: [], lastUpdated: null };
    }
    throw error;
  }
}

async function saveBounties(data) {
  const dir = path.dirname(DATA_FILE);
  try {
    await fs.mkdir(dir, { recursive: true });
  } catch (error) {
    // Directory might already exist
  }
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

async function searchBounties(query) {
  try {
    const response = await axios.get('https://api.github.com/search/issues', {
      headers,
      params: {
        q: query,
        sort: 'created',
        order: 'desc',
        per_page: 30
      }
    });
    return response.data.items || [];
  } catch (error) {
    console.error(`Error searching bounties with query "${query}":`, error.message);
    return [];
  }
}

function extractBountyInfo(issue) {
  const bountyRegex = /\$([0-9,]+)|([0-9,]+)\s*USD|bounty[:\s]*\$?([0-9,]+)/gi;
  const matches = issue.body?.match(bountyRegex);
  let amount = 'Not specified';
  
  if (matches && matches.length > 0) {
    const numbers = matches[0].match(/[0-9,]+/);
    if (numbers) {
      amount = `$${numbers[0]}`;
    }
  }

  return {
    id: issue.id,
    title: issue.title,
    url: issue.html_url,
    repository: issue.repository_url.replace('https://api.github.com/repos/', ''),
    labels: issue.labels.map(l => l.name),
    amount: amount,
    createdAt: issue.created_at,
    updatedAt: issue.updated_at,
    state: issue.state,
    author: issue.user.login
  };
}

async function sendNotification(newBounties) {
  if (!NOTIFICATION_WEBHOOK || newBounties.length === 0) {
    return;
  }

  const message = {
    title: `🎯 Bounty Alert: ${newBounties.length} New ${newBounties.length === 1 ? 'Opportunity' : 'Opportunities'} Found`,
    bounties: newBounties.map(b => ({
      title: b.title,
      repository: b.repository,
      amount: b.amount,
      url: b.url,
      labels: b.labels.join(', ')
    }))
  };

  try {
    await axios.post(NOTIFICATION_WEBHOOK, message);
    console.log('Notification sent successfully');
  } catch (error) {
    console.error('Error sending notification:', error.message);
  }
}

async function main() {
  console.log('🔍 Starting Bounty Scout...');
  
  const existingData = await loadExistingBounties();
  const existingIds = new Set(existingData.bounties.map(b => b.id));
  
  const allIssues = [];
  const seenIds = new Set();

  // Search with multiple queries
  for (const query of SEARCH_QUERIES) {
    console.log(`Searching with query: ${query}`);
    const issues = await searchBounties(query);
    
    for (const issue of issues) {
      if (!seenIds.has(issue.id)) {
        seenIds.add(issue.id);
        allIssues.push(issue);
      }
    }
    
    // Rate limiting - wait 1 second between queries
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  console.log(`Found ${allIssues.length} total bounty issues`);

  // Extract bounty information
  const bounties = allIssues.map(extractBountyInfo);
  
  // Find new bounties
  const newBounties = bounties.filter(b => !existingIds.has(b.id));
  
  console.log(`Found ${newBounties.length} new bounties`);

  if (newBounties.length > 0) {
    console.log('\nNew Bounties:');
    newBounties.forEach(b => {
      console.log(`- ${b.title} (${b.repository}) - ${b.amount}`);
      console.log(`  ${b.url}`);
    });
    
    // Send notification
    await sendNotification(newBounties);
  }

  // Update data file
  const updatedData = {
    bounties: bounties,
    lastUpdated: new Date().toISOString(),
    totalFound: bounties.length,
    newInLastRun: newBounties.length
  };

  await saveBounties(updatedData);
  console.log('\n✅ Bounty Scout completed successfully');
}

if (require.main === module) {
  main().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = { main, searchBounties, extractBountyInfo };
