const axios = require('axios');

class BountyScout {
  constructor(config) {
    this.config = config;
    this.platforms = config.platforms || ['github', 'gitcoin', 'hackerone'];
  }

  async findBounties() {
    const allBounties = [];
    
    for (const platform of this.platforms) {
      try {
        console.log(`🔎 Searching ${platform}...`);
        const bounties = await this.searchPlatform(platform);
        allBounties.push(...bounties);
      } catch (error) {
        console.error(`Error searching ${platform}:`, error.message);
      }
    }
    
    return allBounties;
  }

  async searchPlatform(platform) {
    switch (platform.toLowerCase()) {
      case 'github':
        return await this.searchGitHub();
      case 'gitcoin':
        return await this.searchGitcoin();
      case 'hackerone':
        return await this.searchHackerOne();
      default:
        console.warn(`Unknown platform: ${platform}`);
        return [];
    }
  }

  async searchGitHub() {
    try {
      const queries = [
        'label:bounty state:open',
        'label:"bug bounty" state:open',
        'label:reward state:open',
        'bounty in:title state:open',
        'reward in:title state:open'
      ];
      
      const bounties = [];
      const token = process.env.GITHUB_TOKEN;
      const headers = token ? { Authorization: `token ${token}` } : {};
      
      for (const query of queries) {
        try {
          const response = await axios.get(
            `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&sort=created&order=desc&per_page=20`,
            { headers }
          );
          
          if (response.data && response.data.items) {
            for (const issue of response.data.items) {
              bounties.push({
                id: `github-${issue.id}`,
                platform: 'GitHub',
                title: issue.title,
                url: issue.html_url,
                repository: issue.repository_url.split('/').slice(-2).join('/'),
                createdAt: issue.created_at,
                labels: issue.labels.map(l => l.name),
                description: issue.body ? issue.body.substring(0, 200) : 'No description'
              });
            }
          }
          
          // Rate limiting
          await this.sleep(1000);
        } catch (error) {
          console.error(`Error with query "${query}":`, error.message);
        }
      }
      
      // Remove duplicates
      const uniqueBounties = Array.from(
        new Map(bounties.map(b => [b.id, b])).values()
      );
      
      return uniqueBounties;
    } catch (error) {
      console.error('Error searching GitHub:', error.message);
      return [];
    }
  }

  async searchGitcoin() {
    try {
      const response = await axios.get(
        'https://gitcoin.co/api/v0.1/bounties/',
        {
          params: {
            network: 'mainnet',
            order_by: '-web3_created',
            idx_status: 'open'
          }
        }
      );
      
      if (!response.data) return [];
      
      return response.data.slice(0, 20).map(bounty => ({
        id: `gitcoin-${bounty.id}`,
        platform: 'Gitcoin',
        title: bounty.title,
        url: bounty.url,
        repository: bounty.github_url || 'N/A',
        createdAt: bounty.web3_created,
        value: bounty.value_in_usdt ? `$${bounty.value_in_usdt}` : 'N/A',
        description: bounty.issue_description ? bounty.issue_description.substring(0, 200) : 'No description'
      }));
    } catch (error) {
      console.error('Error searching Gitcoin:', error.message);
      return [];
    }
  }

  async searchHackerOne() {
    // HackerOne doesn't have a public API for bounties
    // This is a placeholder for potential future implementation
    return [];
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = BountyScout;
