# 🎯 GitHub Contributions Extractor

Extract your GitHub contributions data into JSON format with detailed statistics!

## 📦 What You Get

The extracted JSON includes:
- **Daily contributions**: Date, count, and intensity level for each day
- **Statistics**: Total contributions, active days, max in one day, average per day, longest streak
- **Metadata**: Extraction date, date range, and username

### Example Output

```json
{
  "metadata": {
    "extractedAt": "2025-11-19T10:30:00.000Z",
    "username": "Imshakhawat",
    "dateRange": {
      "from": "2024-11-17",
      "to": "2025-11-19"
    }
  },
  "statistics": {
    "totalContributions": 1414,
    "daysWithContributions": 245,
    "totalDays": 368,
    "maxContributionsInDay": 15,
    "averageContributionsPerDay": 3.84,
    "longestStreak": 12
  },
  "contributions": [
    {
      "date": "2024-11-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-19",
      "count": 3,
      "level": 1
    }
    // ... more days
  ]
}
```

## 🚀 Three Methods to Extract

### Method 1: Browser Console (Easiest!)

**Best for:** Quick extraction while browsing GitHub

1. Go to your GitHub profile contributions page: `https://github.com/YOUR_USERNAME`
2. Open browser console:
   - **Chrome/Edge**: Press `F12` or `Ctrl+Shift+J` (Windows) / `Cmd+Option+J` (Mac)
   - **Firefox**: Press `F12` or `Ctrl+Shift+K` (Windows) / `Cmd+Option+K` (Mac)
   - **Safari**: Enable Developer menu first, then `Cmd+Option+C`

3. Copy and paste the entire content of `console-snippet.js` into the console
4. Press Enter

5. The script will automatically:
   - Extract all contributions
   - Display statistics in a table
   - Show the full data object

6. To download or copy:
   ```javascript
   // Download as JSON file
   downloadGitHubContributions()

   // Copy to clipboard
   copyGitHubContributions()

   // Access the data
   console.log(githubContributionsData)
   ```

### Method 2: HTML File (Visual Interface)

**Best for:** Non-technical users or offline extraction

1. Open `extract-contributions.html` in your web browser
2. Follow the on-screen instructions:
   - Go to your GitHub profile
   - Right-click on the contributions graph
   - Select "Inspect" or "Inspect Element"
   - Find `<div class="js-yearly-contributions">`
   - Right-click → Copy → Copy outerHTML
   - Paste into the textarea
3. Click "Extract Contributions"
4. View statistics and JSON output
5. Click "Download JSON" to save the file

### Method 3: Node.js Script (Programmatic)

**Best for:** Automation, batch processing, or integration

#### Installation

```bash
npm install jsdom
```

#### Usage

```javascript
const fs = require('fs');
const { extractContributions, exportResults } = require('./extract-github-contributions');

// Read HTML file
const htmlContent = fs.readFileSync('contributions.html', 'utf8');

// Extract contributions
const contributions = extractContributions(htmlContent);

// Get JSON with statistics
const jsonOutput = exportResults(contributions, true);

// Save to file
fs.writeFileSync('contributions.json', jsonOutput);

console.log('Contributions extracted successfully!');
```

#### Using with Puppeteer (Automated Scraping)

```javascript
const puppeteer = require('puppeteer');
const { extractContributions, exportResults } = require('./extract-github-contributions');

async function scrapeGitHubContributions(username) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.goto(`https://github.com/${username}`);
  await page.waitForSelector('.js-yearly-contributions');

  const htmlContent = await page.evaluate(() => {
    return document.querySelector('.js-yearly-contributions').outerHTML;
  });

  await browser.close();

  const contributions = extractContributions(htmlContent);
  return exportResults(contributions, true);
}

scrapeGitHubContributions('Imshakhawat').then(json => {
  console.log(json);
});
```

## 📊 Data Schema

### Contribution Object

| Field   | Type    | Description                                    |
|---------|---------|------------------------------------------------|
| `date`  | string  | ISO date format (YYYY-MM-DD)                  |
| `count` | number  | Number of contributions on that day           |
| `level` | number  | GitHub's contribution level (0-4)             |

### Statistics Object

| Field                        | Type    | Description                           |
|------------------------------|---------|---------------------------------------|
| `totalContributions`         | number  | Total contributions in the period     |
| `daysWithContributions`      | number  | Number of active days                 |
| `totalDays`                  | number  | Total days in the date range          |
| `maxContributionsInDay`      | number  | Highest contribution count in one day |
| `averageContributionsPerDay` | number  | Average contributions per day         |
| `longestStreak`              | number  | Longest consecutive contribution days |

## 🔧 Advanced Usage

### Filter by Date Range

```javascript
const filteredData = contributions.filter(day => {
  const date = new Date(day.date);
  return date >= new Date('2025-01-01') && date <= new Date('2025-12-31');
});
```

### Get Top Contributing Days

```javascript
const topDays = contributions
  .filter(day => day.count > 0)
  .sort((a, b) => b.count - a.count)
  .slice(0, 10);

console.table(topDays);
```

### Calculate Monthly Stats

```javascript
const monthlyStats = {};

contributions.forEach(day => {
  const month = day.date.substring(0, 7); // YYYY-MM
  if (!monthlyStats[month]) {
    monthlyStats[month] = { total: 0, days: 0 };
  }
  monthlyStats[month].total += day.count;
  if (day.count > 0) monthlyStats[month].days++;
});

console.table(monthlyStats);
```

### Export to CSV

```javascript
function exportToCSV(contributions) {
  const csv = [
    'Date,Contributions,Level',
    ...contributions.map(day => `${day.date},${day.count},${day.level}`)
  ].join('\n');

  return csv;
}

const csv = exportToCSV(contributions);
// Download or save CSV
```

## 🎨 Visualization Ideas

With the extracted JSON data, you can:

1. **Create heatmaps** using libraries like D3.js or Chart.js
2. **Generate reports** with weekly/monthly breakdowns
3. **Build dashboards** to track progress over time
4. **Compare contributions** across different time periods
5. **Analyze patterns** in your coding activity

## 🤝 Contributing

Found a bug or have a feature request? Feel free to submit issues or pull requests!

## 📝 Notes

- The contribution graph shows the last year of activity by default
- GitHub's contribution levels range from 0 (no contributions) to 4 (highest)
- Private repository contributions may not be visible depending on your settings
- The script respects GitHub's HTML structure as of November 2025

## ⚠️ Disclaimer

This tool is for personal use to extract your own contribution data. Always respect GitHub's Terms of Service and rate limits when scraping data programmatically.

## 📄 License

MIT License - Feel free to use and modify as needed!

---

**Made with ❤️ for developers who love data!**
