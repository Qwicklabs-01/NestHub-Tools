/**
 * Backlink Analyzer Logic
 * Handles: HTML parsing, <a> tag extraction, and link auditing
 */

document.addEventListener('DOMContentLoaded', () => {
    const htmlInput = document.getElementById('html-input');
    const btnAnalyze = document.getElementById('btn-analyze');
    
    const resultsArea = document.getElementById('results-area');
    const resultsBody = document.getElementById('results-body');
    
    const statTotal = document.getElementById('stat-total');
    const statExternal = document.getElementById('stat-external');
    const statNofollow = document.getElementById('stat-nofollow');

    // 1. Extraction Core
    const analyze = () => {
        const html = htmlInput.value.trim();
        if (!html) return;

        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const links = doc.querySelectorAll('a');

        const data = [];
        let externalCount = 0;
        let nofollowCount = 0;

        links.forEach(link => {
            const href = link.getAttribute('href') || '#';
            const rel = link.getAttribute('rel') || '';
            
            // Get Anchor Text (Check for images inside)
            let anchor = link.textContent.trim();
            if (!anchor) {
                const img = link.querySelector('img');
                if (img) anchor = `[IMG] ${img.getAttribute('alt') || 'No Alt'}`;
            }
            if (!anchor) anchor = '[Empty Anchor]';

            const isExternal = href.startsWith('http') && !href.includes(window.location.hostname);
            const isNofollow = rel.includes('nofollow');

            if (isExternal) externalCount++;
            if (isNofollow) nofollowCount++;

            data.push({
                anchor,
                url: href,
                isExternal,
                isNofollow
            });
        });

        // Update Stats
        statTotal.textContent = links.length;
        statExternal.textContent = externalCount;
        statNofollow.textContent = nofollowCount;

        renderResults(data);
    };

    const renderResults = (data) => {
        resultsBody.innerHTML = '';
        resultsArea.style.display = 'block';

        if (data.length === 0) {
            resultsBody.innerHTML = '<tr><td colspan="3" style="text-align:center; opacity:0.5; padding:40px;">No links found in the provided HTML.</td></tr>';
            return;
        }

        data.forEach(item => {
            const tr = document.createElement('tr');
            tr.className = 'reveal';
            tr.innerHTML = `
                <td>
                    <div class="anchor-text">${item.anchor}</div>
                    <div class="url-text">${item.url}</div>
                </td>
                <td>
                    <span class="badge" style="background:${item.isExternal ? '#3498db' : '#95a5a6'}">
                        ${item.isExternal ? 'EXTERNAL' : 'INTERNAL'}
                    </span>
                </td>
                <td>
                    <span class="badge ${item.isNofollow ? 'badge-nofollow' : 'badge-follow'}">
                        ${item.isNofollow ? 'NOFOLLOW' : 'DOFOLLOW'}
                    </span>
                </td>
            `;
            resultsBody.appendChild(tr);
        });
    };

    // 2. Listeners
    btnAnalyze.addEventListener('click', analyze);
});
