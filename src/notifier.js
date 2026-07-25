const nodemailer = require('nodemailer');
const config = require('./config');

class Notifier {
  constructor() {
    this.transporter = null;
    if (config.email && config.email.enabled) {
      this.transporter = nodemailer.createTransport({
        service: config.email.service,
        auth: {
          user: config.email.user,
          pass: config.email.password
        }
      });
    }
  }

  /**
   * Send notification about new bounty opportunities
   * @param {Array} opportunities - Array of new opportunities found
   * @returns {Promise<void>}
   */
  async notify(opportunities) {
    if (!opportunities || opportunities.length === 0) {
      console.log('No new opportunities to notify');
      return;
    }

    const count = opportunities.length;
    const title = `🎯 Bounty Alert: ${count} New ${count === 1 ? 'Opportunity' : 'Opportunities'} Found`;
    
    console.log(title);
    
    // Send email notification if configured
    if (this.transporter && config.email.to) {
      await this.sendEmailNotification(title, opportunities);
    }
    
    // Send console notification
    this.sendConsoleNotification(title, opportunities);
    
    // Send desktop notification if available
    this.sendDesktopNotification(title, opportunities);
  }

  /**
   * Send email notification
   * @param {string} title - Notification title
   * @param {Array} opportunities - Array of opportunities
   * @returns {Promise<void>}
   */
  async sendEmailNotification(title, opportunities) {
    try {
      const htmlContent = this.generateEmailHTML(opportunities);
      const textContent = this.generateEmailText(opportunities);

      const mailOptions = {
        from: config.email.user,
        to: config.email.to,
        subject: title,
        text: textContent,
        html: htmlContent
      };

      await this.transporter.sendMail(mailOptions);
      console.log('✅ Email notification sent successfully');
    } catch (error) {
      console.error('❌ Failed to send email notification:', error.message);
    }
  }

  /**
   * Generate HTML content for email
   * @param {Array} opportunities - Array of opportunities
   * @returns {string} HTML content
   */
  generateEmailHTML(opportunities) {
    const opportunitiesHTML = opportunities.map((opp, index) => `
      <div style="margin-bottom: 20px; padding: 15px; border: 1px solid #e0e0e0; border-radius: 5px; background-color: #f9f9f9;">
        <h3 style="margin: 0 0 10px 0; color: #333;">${index + 1}. ${this.escapeHtml(opp.title || 'Untitled')}</h3>
        <p style="margin: 5px 0;"><strong>Platform:</strong> ${this.escapeHtml(opp.platform || 'Unknown')}</p>
        ${opp.reward ? `<p style="margin: 5px 0;"><strong>Reward:</strong> ${this.escapeHtml(opp.reward)}</p>` : ''}
        ${opp.description ? `<p style="margin: 5px 0;"><strong>Description:</strong> ${this.escapeHtml(opp.description)}</p>` : ''}
        ${opp.url ? `<p style="margin: 5px 0;"><a href="${this.escapeHtml(opp.url)}" style="color: #007bff; text-decoration: none;">View Opportunity →</a></p>` : ''}
        ${opp.tags && opp.tags.length > 0 ? `<p style="margin: 5px 0;"><strong>Tags:</strong> ${opp.tags.map(tag => `<span style="background-color: #007bff; color: white; padding: 2px 8px; border-radius: 3px; margin-right: 5px; font-size: 12px;">${this.escapeHtml(tag)}</span>`).join('')}</p>` : ''}
      </div>
    `).join('');

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Bounty Alert</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; margin-bottom: 30px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 28px;">🎯 Bounty Alert</h1>
          <p style="color: white; margin: 10px 0 0 0; font-size: 18px;">${opportunities.length} New ${opportunities.length === 1 ? 'Opportunity' : 'Opportunities'} Found</p>
        </div>
        <div>
          ${opportunitiesHTML}
        </div>
        <div style="margin-top: 30px; padding: 20px; background-color: #f0f0f0; border-radius: 5px; text-align: center;">
          <p style="margin: 0; color: #666;">This is an automated notification from BountyScout</p>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Generate plain text content for email
   * @param {Array} opportunities - Array of opportunities
   * @returns {string} Plain text content
   */
  generateEmailText(opportunities) {
    const opportunitiesText = opportunities.map((opp, index) => {
      let text = `\n${index + 1}. ${opp.title || 'Untitled'}\n`;
      text += `Platform: ${opp.platform || 'Unknown'}\n`;
      if (opp.reward) text += `Reward: ${opp.reward}\n`;
      if (opp.description) text += `Description: ${opp.description}\n`;
      if (opp.url) text += `URL: ${opp.url}\n`;
      if (opp.tags && opp.tags.length > 0) text += `Tags: ${opp.tags.join(', ')}\n`;
      return text;
    }).join('\n' + '-'.repeat(50) + '\n');

    return `
🎯 Bounty Alert: ${opportunities.length} New ${opportunities.length === 1 ? 'Opportunity' : 'Opportunities'} Found

${opportunitiesText}

---
This is an automated notification from BountyScout
    `;
  }

  /**
   * Send console notification
   * @param {string} title - Notification title
   * @param {Array} opportunities - Array of opportunities
   */
  sendConsoleNotification(title, opportunities) {
    console.log('\n' + '='.repeat(60));
    console.log(title);
    console.log('='.repeat(60));
    
    opportunities.forEach((opp, index) => {
      console.log(`\n${index + 1}. ${opp.title || 'Untitled'}`);
      console.log(`   Platform: ${opp.platform || 'Unknown'}`);
      if (opp.reward) console.log(`   Reward: ${opp.reward}`);
      if (opp.description) console.log(`   Description: ${opp.description.substring(0, 100)}${opp.description.length > 100 ? '...' : ''}`);
      if (opp.url) console.log(`   URL: ${opp.url}`);
      if (opp.tags && opp.tags.length > 0) console.log(`   Tags: ${opp.tags.join(', ')}`);
    });
    
    console.log('\n' + '='.repeat(60) + '\n');
  }

  /**
   * Send desktop notification
   * @param {string} title - Notification title
   * @param {Array} opportunities - Array of opportunities
   */
  sendDesktopNotification(title, opportunities) {
    try {
      // Check if node-notifier is available
      const notifier = require('node-notifier');
      
      const message = opportunities.length === 1
        ? opportunities[0].title || 'New bounty opportunity available'
        : `${opportunities.length} new bounty opportunities available`;

      notifier.notify({
        title: title,
        message: message,
        sound: true,
        wait: false,
        timeout: 10
      });
    } catch (error) {
      // node-notifier not installed or not available, skip desktop notification
    }
  }

  /**
   * Escape HTML special characters
   * @param {string} text - Text to escape
   * @returns {string} Escaped text
   */
  escapeHtml(text) {
    if (!text) return '';
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return String(text).replace(/[&<>"']/g, m => map[m]);
  }
}

module.exports = new Notifier();