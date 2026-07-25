const fs = require('fs').promises;
const path = require('path');

class StorageService {
  constructor() {
    this.dataDir = path.join(process.cwd(), 'data');
    this.dataFile = path.join(this.dataDir, 'bounties.json');
  }

  async load() {
    try {
      // Ensure data directory exists
      await fs.mkdir(this.dataDir, { recursive: true });
      
      // Try to read existing data
      const data = await fs.readFile(this.dataFile, 'utf8');
      const parsed = JSON.parse(data);
      
      if (Array.isArray(parsed)) {
        return parsed;
      }
      
      return [];
    } catch (error) {
      if (error.code === 'ENOENT') {
        // File doesn't exist yet, return empty array
        return [];
      }
      
      console.error('Error loading bounty data:', error.message);
      return [];
    }
  }

  async save(bounties) {
    try {
      // Ensure data directory exists
      await fs.mkdir(this.dataDir, { recursive: true });
      
      // Save bounties with timestamp
      const data = {
        lastUpdated: new Date().toISOString(),
        count: bounties.length,
        bounties: bounties
      };
      
      await fs.writeFile(this.dataFile, JSON.stringify(bounties, null, 2));
      
      // Also save a backup with timestamp
      const timestamp = new Date().toISOString().split('T')[0];
      const backupFile = path.join(this.dataDir, `bounties-${timestamp}.json`);
      await fs.writeFile(backupFile, JSON.stringify(data, null, 2));
      
      return true;
    } catch (error) {
      console.error('Error saving bounty data:', error.message);
      throw error;
    }
  }
}

module.exports = StorageService;
