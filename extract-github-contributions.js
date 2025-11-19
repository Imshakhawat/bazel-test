// GitHub Contributions Extractor
// This script extracts contribution data from GitHub's contribution graph HTML

function extractContributions(htmlString) {
  // Create a temporary DOM element to parse the HTML
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');

  // Select all contribution day cells
  const contributionCells = doc.querySelectorAll('td[data-date]');

  const contributions = [];

  contributionCells.forEach(cell => {
    const date = cell.getAttribute('data-date');
    const level = parseInt(cell.getAttribute('data-level'), 10);

    // Find the associated tooltip to get the exact contribution count
    const cellId = cell.getAttribute('id');
    const tooltip = doc.querySelector(`tool-tip[for="${cellId}"]`);

    let count = 0;
    if (tooltip) {
      const tooltipText = tooltip.textContent.trim();

      // Parse contribution count from text like "5 contributions on November 24th."
      // or "No contributions on November 17th."
      if (tooltipText.startsWith('No contributions')) {
        count = 0;
      } else {
        const match = tooltipText.match(/^(\d+)\s+contribution/);
        if (match) {
          count = parseInt(match[1], 10);
        }
      }
    }

    contributions.push({
      date: date,
      count: count,
      level: level
    });
  });

  // Sort by date
  contributions.sort((a, b) => new Date(a.date) - new Date(b.date));

  return contributions;
}

// Function to calculate statistics
function calculateStats(contributions) {
  const totalContributions = contributions.reduce((sum, day) => sum + day.count, 0);
  const daysWithContributions = contributions.filter(day => day.count > 0).length;
  const maxContributions = Math.max(...contributions.map(day => day.count));
  const avgContributions = (totalContributions / contributions.length).toFixed(2);

  return {
    totalContributions,
    daysWithContributions,
    totalDays: contributions.length,
    maxContributionsInDay: maxContributions,
    averageContributionsPerDay: parseFloat(avgContributions)
  };
}

// Function to export results
function exportResults(contributions, includeStats = true) {
  const result = {
    contributions: contributions
  };

  if (includeStats) {
    result.statistics = calculateStats(contributions);
  }

  return JSON.stringify(result, null, 2);
}

// Usage in browser console:
// 1. Copy the HTML content from GitHub's contribution graph
// 2. Run: const htmlContent = `paste your HTML here`;
// 3. Run: const data = extractContributions(htmlContent);
// 4. Run: console.log(exportResults(data));

// For Node.js environment with jsdom
if (typeof module !== 'undefined' && module.exports) {
  const jsdom = require('jsdom');
  const { JSDOM } = jsdom;

  // Override DOMParser for Node.js
  global.DOMParser = class {
    parseFromString(htmlString) {
      const dom = new JSDOM(htmlString);
      return dom.window.document;
    }
  };

  module.exports = { extractContributions, calculateStats, exportResults };
}

// Browser-ready version - paste this directly into console:
console.log(`
GitHub Contributions Extractor Ready!

Usage:
1. const htmlContent = document.querySelector('.js-yearly-contributions').outerHTML;
2. const data = extractContributions(htmlContent);
3. console.log(exportResults(data));
4. To download as JSON file, run: downloadJSON(data);
`);

// Helper function to download JSON file in browser
function downloadJSON(contributions) {
  const jsonString = exportResults(contributions);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `github-contributions-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
