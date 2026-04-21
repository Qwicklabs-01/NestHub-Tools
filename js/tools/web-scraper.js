/**
 * Web Scraper & Meta Extractor Logic
 * Handles: URL fetching/proxy, DOM parsing, and Data Extraction
 */

document.addEventListener('DOMContentLoaded', () => {
    const targetUrl = document.getElementById('target-url');
    const btnScrape = document.getElementById('btn-scrape');
    const resultsArea = document.getElementById('results-area');
    
    const resTitle = document.getElementById('res-title');
    const resDescription = document.getElementById('res-description');
    const resCanonical = document.getElementById('res-canonical');
    const resStats = document.getElementById('res-stats');
    const resHeaders = document.getElementById('res-headers');

    // 1. Scrape Logic
    btnScrape.addEventListener('click', async () => {
        const url = targetUrl.value.trim();
        if (!url) return alert('Please enter a URL');

        btnScrape.disabled = true;
        btnScrape.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';

        try {
            const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
            const res = await fetch(proxyUrl);
            const data = await res.json();
            
            if (!data.contents) throw new Error('No content returned from proxy');

            const parser = new DOMParser();
            const doc = parser.parseFromString(data.contents, 'text/html');

            displayResults(doc);
            resultsArea.style.display = 'block';
            resultsArea.scrollIntoView({ behavior: 'smooth' });

        } catch (err) {
            console.error(err);
            alert('Analysis failed. The website might be blocking automated access or the URL is invalid.');
        } finally {
            btnScrape.disabled = false;
            btnScrape.innerHTML = 'Analyze Website';
        }
    });

    // 2. Data Extraction & Display
    const displayResults = (doc) => {
        // Meta Tags
        resTitle.textContent = doc.title || 'No title found';
        const desc = doc.querySelector('meta[name="description"]');
        resDescription.textContent = desc ? desc.getAttribute('content') : 'No description found';
        const canonical = doc.querySelector('link[rel="canonical"]');
        resCanonical.textContent = canonical ? canonical.getAttribute('href') : 'No canonical tag found';

        // Stats
        resStats.innerHTML = '';
        const counts = {
            'Images': doc.querySelectorAll('img').length,
            'Links': doc.querySelectorAll('a').length,
            'Paragraphs': doc.querySelectorAll('p').length,
            'Scripts': doc.querySelectorAll('script').length,
            'Styles': doc.querySelectorAll('link[rel="stylesheet"]').length
        };

        for (const [key, val] of Object.entries(counts)) {
            const badge = document.createElement('span');
            badge.className = 'stat-badge';
            badge.innerHTML = `<strong>${val}</strong> ${key}`;
            resStats.appendChild(badge);
        }

        // Headers
        resHeaders.innerHTML = '';
        const headers = doc.querySelectorAll('h1, h2, h3');
        if (headers.length === 0) {
            resHeaders.innerHTML = '<div class="data-value">No H1-H3 headers found</div>';
        } else {
            headers.forEach(h => {
                const item = document.createElement('div');
                item.className = 'data-item';
                item.innerHTML = `
                    <div class="data-label">${h.tagName}</div>
                    <div class="data-value">${h.innerText.trim() || '[Empty]'}</div>
                `;
                resHeaders.appendChild(item);
            });
        }
    };
});
