/**
 * Robots.txt Generator Logic
 * Handles: Real-time text generation and crawler instructions
 */

document.addEventListener('DOMContentLoaded', () => {
    const defaultPolicy = document.getElementById('default-policy');
    const crawlDelay = document.getElementById('crawl-delay');
    const sitemapUrl = document.getElementById('sitemap-url');
    const rulesContainer = document.getElementById('rules-container');
    const btnAddRule = document.getElementById('btn-add-rule');
    const robotsOutput = document.getElementById('robots-output');
    const btnDownload = document.getElementById('btn-download');

    // 1. Rule Management
    btnAddRule.addEventListener('click', () => {
        const div = document.createElement('div');
        div.className = 'rule-item';
        div.innerHTML = `
            <input type="text" placeholder="/path/" class="rule-path">
            <button class="btn-remove" style="background:none; border:none; color:var(--accent-secondary); cursor:pointer;"><i class="fas fa-times"></i></button>
        `;
        rulesContainer.appendChild(div);
        attachRowEvents(div);
        generate();
    });

    const attachRowEvents = (row) => {
        row.querySelector('.rule-path').addEventListener('input', generate);
        row.querySelector('.btn-remove').addEventListener('click', () => {
            row.remove();
            generate();
        });
    };

    // 2. Generation Logic
    const generate = () => {
        let content = '';

        content += `User-agent: *\n`;
        
        // Default Policy
        if (defaultPolicy.value === 'disallow') {
            content += `Disallow: /\n`;
        } else {
            // Specific Disallows
            const paths = rulesContainer.querySelectorAll('.rule-path');
            paths.forEach(input => {
                const p = input.value.trim();
                if (p) content += `Disallow: ${p}\n`;
            });
        }

        // Crawl Delay
        const delay = crawlDelay.value;
        if (delay) {
            content += `Crawl-delay: ${delay}\n`;
        }

        // Sitemap
        const sitemap = sitemapUrl.value.trim();
        if (sitemap) {
            content += `\nSitemap: ${sitemap}\n`;
        }

        robotsOutput.textContent = content.trim();
    };

    // 3. Listeners
    [defaultPolicy, crawlDelay, sitemapUrl].forEach(el => {
        el.addEventListener('change', generate);
        el.addEventListener('input', generate);
    });
    
    // Initial row attachment
    rulesContainer.querySelectorAll('.rule-item').forEach(attachRowEvents);

    btnDownload.addEventListener('click', () => {
        const text = robotsOutput.textContent;
        if (!text) return;

        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'robots.txt';
        a.click();
        URL.revokeObjectURL(url);
    });

    // Initial run
    generate();
});
