// GitHub Contributions Extractor - Browser Console Snippet
// Paste this directly into your browser console on GitHub's contributions page

(function() {
    console.log('%c🎯 GitHub Contributions Extractor', 'color: #58a6ff; font-size: 20px; font-weight: bold;');

    // Extract contributions from the page
    const contributionCells = document.querySelectorAll('td[data-date]');

    if (contributionCells.length === 0) {
        console.error('❌ No contribution data found. Make sure you are on a GitHub profile contributions page!');
        return;
    }

    const contributions = [];

    contributionCells.forEach(cell => {
        const date = cell.getAttribute('data-date');
        const level = parseInt(cell.getAttribute('data-level'), 10);
        const cellId = cell.getAttribute('id');
        const tooltip = document.querySelector(`tool-tip[for="${cellId}"]`);

        let count = 0;
        if (tooltip) {
            const tooltipText = tooltip.textContent.trim();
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

    // Calculate statistics
    const totalContributions = contributions.reduce((sum, day) => sum + day.count, 0);
    const daysWithContributions = contributions.filter(day => day.count > 0).length;
    const maxContributions = Math.max(...contributions.map(day => day.count));
    const avgContributions = (totalContributions / contributions.length).toFixed(2);

    // Find longest streak
    let currentStreak = 0;
    let longestStreak = 0;
    contributions.forEach(day => {
        if (day.count > 0) {
            currentStreak++;
            longestStreak = Math.max(longestStreak, currentStreak);
        } else {
            currentStreak = 0;
        }
    });

    const statistics = {
        totalContributions,
        daysWithContributions,
        totalDays: contributions.length,
        maxContributionsInDay: maxContributions,
        averageContributionsPerDay: parseFloat(avgContributions),
        longestStreak,
        dateRange: {
            from: contributions[0]?.date,
            to: contributions[contributions.length - 1]?.date
        }
    };

    const result = {
        metadata: {
            extractedAt: new Date().toISOString(),
            username: window.location.pathname.split('/')[1],
            dateRange: statistics.dateRange
        },
        statistics: statistics,
        contributions: contributions
    };

    // Display statistics in console
    console.log('%c📊 Statistics', 'color: #3fb950; font-size: 16px; font-weight: bold;');
    console.table(statistics);

    console.log('%c📝 Full Data', 'color: #58a6ff; font-size: 16px; font-weight: bold;');
    console.log(result);

    // Create download function
    window.downloadGitHubContributions = function() {
        const jsonString = JSON.stringify(result, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `github-contributions-${result.metadata.username}-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        console.log('%c✅ JSON file downloaded!', 'color: #3fb950; font-size: 14px; font-weight: bold;');
    };

    // Create copy to clipboard function
    window.copyGitHubContributions = function() {
        const jsonString = JSON.stringify(result, null, 2);
        navigator.clipboard.writeText(jsonString).then(() => {
            console.log('%c✅ JSON copied to clipboard!', 'color: #3fb950; font-size: 14px; font-weight: bold;');
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    };

    console.log('%c\n💡 Usage:', 'color: #d29922; font-size: 14px; font-weight: bold;');
    console.log('• downloadGitHubContributions() - Download as JSON file');
    console.log('• copyGitHubContributions() - Copy JSON to clipboard');
    console.log('• Type "result" to see the full data object\n');

    // Make result globally accessible
    window.githubContributionsData = result;

    console.log(`%c✅ Successfully extracted ${contributions.length} days of contributions!`, 'color: #3fb950; font-size: 14px; font-weight: bold;');

    return result;
})();
