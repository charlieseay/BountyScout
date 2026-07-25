const fs = require('fs').promises;
const path = require('path');

class Storage {
  constructor(filePath = 'data/bounties.json') {
    this.filePath = filePath;
  }

  async load() {
    try {
      const data = await fs.readFile(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        // File doesn't exist yet, return empty array
        return [];
      }
      throw error;
    }
  }

  async save(bounties) {
    try {
      // Ensure directory exists
      const dir = path.dirname(this.filePath);
      await fs.mkdir(dir, { recursive: true });

      // Save bounties
      await fs.writeFile(this.filePath, JSON.stringify(bounties, null, 2), 'utf8');
    } catch (error) {
      console.error('Error saving bounties:', error);
      throw error;
    }
  }
}

module.exports = Storage;
