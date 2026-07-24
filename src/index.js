const axios = require('axios');
const fs = require('fs').promises;
const path = require('path');

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const PLATFORMS = [
  {
    name: 'GitHub',
    searchQueries: [
      'label:bounty is:open is:issue',
      'label:"bug bounty" is:open is:issue',
      'label:reward is:open is:issue',
      'label:"good first issue" label:bounty is:open is:issue'
    ]
  }
];

const PREVIOUS_DATA_FILE = path.join(__dirname, '..', 'data', 'previous-bounties.json');
const OUTPUT_FILE = path.join(__dirname, '..', 'data', 'bounties.json');
const README_FILE = path.join(__dirname, '..', 'README.md');

class BountyScout {
  constructor() {
    this.bounties = [];
    this.previousBounties = [];
  }

  async loadPreviousBounties() {
    try {
      const data = await fs.readFile(PREVIOUS_DATA_FILE, 'utf-8');
      this.previousBounties = JSON.parse(data);
    } catch (error) {
      console.log('No previous bounties found, starting fresh');
      this.previousBounties = [];
    }
  }

  async searchGitHubBounties(query) {
    try {
      const response = await axios.get('https://api.github.com/search/issues', {
        params: {
          q: query,
          sort: 'created',
          order: 'desc',
          per_page: 100
        },
        headers: {
          'Authorization': `token ${GITHUB_TOKEN}`,
          'Accept': 'application/vnd.github.v3+json'
        }
      });

      return response.data.items.map(issue => ({
        id: `github-${issue.id}`,
        title: issue.title,
        url: issue.html_url,
        repository: issue.repository_url.replace('https://api.github.com/repos/', ''),
        labels: issue.labels.map(l => l.name),
        createdAt: issue.created_at,
        updatedAt: issue.updated_at,
        state: issue.state,
        platform: 'GitHub',
        description: issue.body ? issue.body.substring(0, 200) : 'No description'
      }));
    } catch (error) {
      console.error(`Error searching GitHub with query "${query}":`, error.message);
      return [];
    }
  }

  async scoutBounties() {
    console.log('🔍 Starting bounty scout...');
    
    for (const platform of PLATFORMS) {
      if (platform.name === 'GitHub') {
        for (const query of platform.searchQueries) {
          console.log(`Searching: ${query}`);
          const results = await this.searchGitHubBounties(query);
          this.bounties.push(...results);
          
          // Rate limiting
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
    }

    // Remove duplicates
    this.bounties = this.bounties.filter((bounty, index, self) =>
      index === self.findIndex(b => b.id === bounty.id)
    );

    console.log(`✅ Found ${this.bounties.length} total bounties`);
  }

  findNewBounties() {
    const previousIds = new Set(this.previousBounties.map(b => b.id));
    return this.bounties.filter(bounty => !previousIds.has(bounty.id));
  }

  async saveBounties() {
    try {
      await fs.mkdir(path.dirname(OUTPUT_FILE), { recursive: true });
      await fs.writeFile(OUTPUT_FILE, JSON.stringify(this.bounties, null, 2));
      await fs.writeFile(PREVIOUS_DATA_FILE, JSON.stringify(this.bounties, null, 2));
      console.log('💾 Bounties saved successfully');
    } catch (error) {
      console.error('Error saving bounties:', error.message);
      throw error;
    }
  }

  async updateReadme(newBounties) {
    try {
      let readme = await fs.readFile(README_FILE, 'utf-8');
      
      const timestamp = new Date().toISOString();
      const newBountiesCount = newBounties.length;
      const totalBountiesCount = this.bounties.length;

      // Update stats section
      const statsSection = `## 📊 Stats\n\n- **Total Bounties Found:** ${totalBountiesCount}\n- **New Bounties (Last Run):** ${newBountiesCount}\n- **Last Updated:** ${timestamp}\n`;

      // Update or add stats section
      if (readme.includes('## 📊 Stats')) {
        readme = readme.replace(/## 📊 Stats[\s\S]*?(?=\n##|$)/, statsSection);
      } else {
        readme = statsSection + '\n' + readme;
      }

      // Add recent bounties section
      let recentSection = '\n## 🎯 Recent Bounties\n\n';
      const recentBounties = this.bounties.slice(0, 10);
      
      if (recentBounties.length > 0) {
        recentSection += '| Title | Repository | Labels | Created |\n';
        recentSection += '|-------|------------|--------|---------|\n';
        
        for (const bounty of recentBounties) {
          const title = bounty.title.substring(0, 50) + (bounty.title.length > 50 ? '...' : '');
          const labels = bounty.labels.slice(0, 3).join(', ');
          const created = new Date(bounty.createdAt).toLocaleDateString();
          recentSection += `| [${title}](${bounty.url}) | ${bounty.repository} | ${labels} | ${created} |\n`;
        }
      } else {
        recentSection += 'No bounties found yet.\n';
      }

      // Update or add recent bounties section
      if (readme.includes('## 🎯 Recent Bounties')) {
        readme = readme.replace(/## 🎯 Recent Bounties[\s\S]*?(?=\n##|$)/, recentSection);
      } else {
        readme += '\n' + recentSection;
      }

      await fs.writeFile(README_FILE, readme);
      console.log('📝 README updated successfully');
    } catch (error) {
      console.error('Error updating README:', error.message);
    }
  }

  async createIssueAlert(newBounties) {
    if (newBounties.length === 0) {
      console.log('No new bounties to report');
      return;
    }

    console.log(`🎯 Bounty Alert: ${newBounties.length} New Opportunit${newBounties.length === 1 ? 'y' : 'ies'} found`);
    
    // Log details of new bounties
    newBounties.forEach((bounty, index) => {
      console.log(`\n${index + 1}. ${bounty.title}`);
      console.log(`   Repository: ${bounty.repository}`);
      console.log(`   URL: ${bounty.url}`);
      console.log(`   Labels: ${bounty.labels.join(', ')}`);
    });
  }

  async run() {
    try {
      await this.loadPreviousBounties();
      await this.scoutBounties();
      
      const newBounties = this.findNewBounties();
      
      await this.saveBounties();
      await this.updateReadme(newBounties);
      await this.createIssueAlert(newBounties);
      
      console.log('\n✨ Bounty Scout completed successfully!');
    } catch (error) {
      console.error('❌ Error running Bounty Scout:', error.message);
      process.exit(1);
    }
  }
}

// Run the scout
const scout = new BountyScout();
scout.run();
