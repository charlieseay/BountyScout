const axios = require('axios');

class BountyScout {
  constructor() {
    this.sources = [
      {
        name: 'GitHub Issues',
        fetch: this.fetchGitHubBounties.bind(this)
      },
      {
        name: 'Gitcoin',
        fetch: this.fetchGitcoinBounties.bind(this)
      }
    ];
  }

  async fetchBounties() {
    const allBounties = [];
    
    for (const source of this.sources) {
      try {
        console.log(`🔎 Fetching from ${source.name}...`);
        const bounties = await source.fetch();
        allBounties.push(...bounties);
        console.log(`  ✓ Found ${bounties.length} bounties from ${source.name}`);
      } catch (error) {
        console.error(`  ✗ Error fetching from ${source.name}:`, error.message);
      }
    }
    
    return allBounties;
  }

  async fetchGitHubBounties() {
    const bounties = [];
    const labels = ['bounty', 'bug-bounty', 'reward', 'prize', 'hackathon'];
    const token = process.env.GITHUB_TOKEN;
    
    const headers = token ? {
      'Authorization': `token ${token}`,
      'Accept': 'application/vnd.github.v3+json'
    } : {
      'Accept': 'application/vnd.github.v3+json'
    };

    for (const label of labels) {
      try {
        const response = await axios.get(
          `https://api.github.com/search/issues?q=label:${label}+state:open+type:issue&sort=created&order=desc&per_page=50`,
          { headers, timeout: 10000 }
        );
        
        if (response.data && response.data.items) {
          for (const issue of response.data.items) {
            bounties.push({
              id: `github-${issue.id}`,
              title: issue.title,
              url: issue.html_url,
              repository: issue.repository_url.replace('https://api.github.com/repos/', ''),
              description: issue.body ? issue.body.substring(0, 200) : 'No description',
              labels: issue.labels.map(l => l.name),
              createdAt: issue.created_at,
              source: 'GitHub'
            });
          }
        }
        
        // Rate limiting delay
        await this.sleep(1000);
      } catch (error) {
        if (error.response && error.response.status === 403) {
          console.warn(`  ⚠️  Rate limited on GitHub API`);
          break;
        }
        throw error;
      }
    }
    
    // Remove duplicates
    const uniqueBounties = Array.from(
      new Map(bounties.map(b => [b.id, b])).values()
    );
    
    return uniqueBounties;
  }

  async fetchGitcoinBounties() {
    try {
      const response = await axios.get(
        'https://gitcoin.co/api/v0.1/bounties/?network=mainnet&idx_status=open&order_by=-web3_created',
        { timeout: 10000 }
      );
      
      if (!response.data) {
        return [];
      }
      
      return response.data.slice(0, 50).map(bounty => ({
        id: `gitcoin-${bounty.id}`,
        title: bounty.title,
        url: bounty.url,
        repository: bounty.github_url || 'N/A',
        description: bounty.issue_description ? bounty.issue_description.substring(0, 200) : 'No description',
        value: bounty.value_in_usdt,
        currency: 'USD',
        createdAt: bounty.web3_created,
        source: 'Gitcoin'
      }));
    } catch (error) {
      console.warn('  ⚠️  Could not fetch Gitcoin bounties:', error.message);
      return [];
    }
  }

  findNewBounties(previousBounties, currentBounties) {
    const previousIds = new Set(previousBounties.map(b => b.id));
    return currentBounties.filter(bounty => !previousIds.has(bounty.id));
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = BountyScout;
