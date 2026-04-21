/**
 * Sitemap XML Generator Logic
 * Handles: Dynamic URL entries and real-time XML serialization
 */

document.addEventListener('DOMContentLoaded', () => {
    const urlContainer = document.getElementById('url-container');
    const btnAddUrl = document.getElementById('btn-add-url');
    const xmlOutput = document.getElementById('xml-output');
    const btnDownload = document.getElementById('btn-download');

    // 1. URL Row Management
    btnAddUrl.addEventListener('click', () => {
        const div = document.createElement('div');
        div.className = 'url-row';
        div.innerHTML = `
            <input type="url" placeholder="https://yourwebsite.com/new-page" class="sitemap-url">
            <select class="sitemap-freq">
                <option value="daily">Daily</option>
                <option value="always">Always</option>
                <option value="hourly">Hourly</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
                <option value="never">Never</option>
            </select>
            <select class="sitemap-priority">
                <option value="1.0">1.0</option>
                <option value="0.8" selected>0.8</option>
                <option value="0.5">0.5</option>
                <option value="0.3">0.3</option>
                <option value="0.1">0.1</option>
            </select>
            <button class="btn-remove" style="background:none; border:none; color:var(--accent-secondary); cursor:pointer;"><i class="fas fa-times"></i></button>
        `;
        urlContainer.appendChild(div);
        attachRowEvents(div);
        generate();
    });

    const attachRowEvents = (row) => {
        row.querySelectorAll('input, select').forEach(el => {
            el.addEventListener('input', generate);
        });
        row.querySelector('.btn-remove').addEventListener('click', () => {
            row.remove();
            generate();
        });
    };

    // 2. XML Generation
    const generate = () => {
        let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
        xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

        const rows = urlContainer.querySelectorAll('.url-row');
        rows.forEach(row => {
            const url = row.querySelector('.sitemap-url').value.trim();
            const freq = row.querySelector('.sitemap-freq').value;
            const priority = row.querySelector('.sitemap-priority').value;

            if (url) {
                xml += `  <url>\n`;
                xml += `    <loc>${escapeXml(url)}</loc>\n`;
                xml += `    <changefreq>${freq}</changefreq>\n`;
                xml += `    <priority>${priority}</priority>\n`;
                xml += `  </url>\n`;
            }
        });

        xml += `</urlset>`;
        
        // Escape for display (visual only)
        xmlOutput.textContent = xml;
    };

    const escapeXml = (unsafe) => {
        return unsafe.replace(/[<>&'"]/g, (c) => {
            switch (c) {
                case '<': return '&lt;';
                case '>': return '&gt;';
                case '&': return '&amp;';
                case '\'': return '&apos;';
                case '"': return '&quot;';
            }
        });
    };

    // 3. Listeners
    urlContainer.querySelectorAll('.url-row').forEach(attachRowEvents);

    btnDownload.addEventListener('click', () => {
        const text = xmlOutput.textContent;
        if (!text) return;

        const blob = new Blob([text], { type: 'application/xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sitemap.xml';
        a.click();
        URL.revokeObjectURL(url);
    });

    // Initial run
    generate();
});
