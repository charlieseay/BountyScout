const fs = require('fs');
const path = require('path');
const https = require('https');

const TEMP_FILE = path.join(__dirname, '..', 'data', 'new-bounties.json');

// Load new bounties
function loadNewBounties() {
  try {
    if (fs.existsSync(TEMP_FILE)) {
      const data = fs.readFileSync(TEMP_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading new bounties:', error.message);
  }
  return [];
}

// Make HTTPS POST request
function makePostRequest(url, data, options = {}) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(data);
    
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
        ...options.headers
      }
    };
    
    const req = https.request(url, requestOptions, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          resolve({
            statusCode: res.statusCode,
            data: JSON.parse(responseData)
          });
        } catch (error) {
          resolve({
            statusCode: res.statusCode,
            data: responseData
          });
        }
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    req.write(postData);
    req.end();
  });
}

// Format bounty list for issue body
function formatBounties(bounties) {
  let body = `## 🎯 New Bounty Opportunities\n\n`;
  body += `Found **${bounties.length}** new bounty ${bounties.length === 1 ? 'opportunity' : 'opportunities'}!\n\n`;
  
  bounties.forEach((bounty, index) => {
    body += `### ${index + 1}. ${bounty.title}\n\n`;
    body += `- **Repository:** ${bounty.repository}\n`;
    body += `- **URL:** ${bounty.url}\n`;
    body += `- **Labels:** ${bounty.labels.join(', ')}\n`;
    body += `- **Created:** ${new Date(bounty.created_at).toLocaleDateString()}\n`;
    
    if (bounty.body && bounty.body.trim()) {
      body += `\n**Description:**\n${bounty.body}${bounty.body.length >= 500 ? '...' : ''}\n`;
    }
    
    body += `\n---\n\n`;
  });
  
  body += `\n*Last checked: ${new Date().toISOString()}*\n`;
  body += `\n*This issue was automatically created by BountyScout*`;
  
  return body;
}

// Create GitHub issue
async function createGitHubIssue(title, body) {
  const token = process.env.GITHUB_TOKEN;
  
  if (!token) {
    console.error('GITHUB_TOKEN not found');
    return false;
  }
  
  // Extract repo info from GitHub Actions environment
  const repo = process.env.GITHUB_REPOSITORY || 'vansh-09/BountyScout';
  const url = `https://api.github.com/repos/${repo}/issues`;
  
  const issueData = {
    title: title,
    body: body,
    labels: ['bounty-alert', 'automated']
  };
  
  try {
    const response = await makePostRequest(url, issueData, {
      headers: {
        'User-Agent': 'BountyScout',
        'Accept': 'application/vnd.github.v3+json',
        'Authorization': `token ${token}`
      }
    });
    
    if (response.statusCode === 201) {
      console.log('Issue created successfully:', response.data.html_url);
      return true;
    } else {
      console.error('Failed to create issue:', response.statusCode, response.data);
      return false;
    }
  } catch (error) {
    console.error('Error creating issue:', error.message);
    return false;
  }
}

// Main function
async function main() {
  console.log('Checking for new bounties to report...');
  
  const newBounties = loadNewBounties();
  
  if (newBounties.length === 0) {
    console.log('No new bounties found. Skipping issue creation.');
    return;
  }
  
  console.log(`Creating issue for ${newBounties.length} new bounties...`);
  
  const title = `🎯 Bounty Alert: ${newBounties.length} New ${newBounties.length === 1 ? 'Opportunity' : 'Opportunities'} Found`;
  const body = formatBounties(newBounties);
  
  await createGitHubIssue(title, body);
  
  console.log('Issue creation process completed');
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});