/**
 * Meta Tag Generator Logic
 * Handles: Real-time HTML generation and search preview sync
 */

document.addEventListener('DOMContentLoaded', () => {
    const inputs = {
        title: document.getElementById('meta-title'),
        desc: document.getElementById('meta-description'),
        keywords: document.getElementById('meta-keywords'),
        ogTitle: document.getElementById('og-title'),
        ogUrl: document.getElementById('og-url'),
        ogImage: document.getElementById('og-image'),
        twitterHandle: document.getElementById('twitter-handle'),
        twitterCard: document.getElementById('twitter-card')
    };

    const outputBox = document.getElementById('html-output');
    const btnCopy = document.getElementById('btn-copy');

    // Preview elements
    const prevTitle = document.getElementById('prev-title');
    const prevDesc = document.getElementById('prev-description');
    const prevUrl = document.getElementById('prev-url');

    // 1. Generation Logic
    const generate = () => {
        const t = inputs.title.value || 'Your Page Title Appears Here';
        const d = inputs.desc.value || 'Your meta description will appear here in search engine results.';
        const k = inputs.keywords.value;
        const ogT = inputs.ogTitle.value || t;
        const ogU = inputs.ogUrl.value || 'https://yourwebsite.com/';
        const ogI = inputs.ogImage.value || 'https://yourwebsite.com/og-image.jpg';
        const twH = inputs.twitterHandle.value || '@YourBrand';
        const twC = inputs.twitterCard.value || 'summary_large_image';

        // Update Code Box
        let html = '';
        html += `<!-- Primary Meta Tags -->\n`;
        html += `<title>${t}</title>\n`;
        html += `<meta name="title" content="${t}">\n`;
        if (d) html += `<meta name="description" content="${d}">\n`;
        if (k) html += `<meta name="keywords" content="${k}">\n`;
        
        html += `\n<!-- Open Graph / Facebook -->\n`;
        html += `<meta property="og:type" content="website">\n`;
        html += `<meta property="og:url" content="${ogU}">\n`;
        html += `<meta property="og:title" content="${ogT}">\n`;
        if (d) html += `<meta property="og:description" content="${d}">\n`;
        html += `<meta property="og:image" content="${ogI}">\n`;

        html += `\n<!-- Twitter -->\n`;
        html += `<meta property="twitter:card" content="${twC}">\n`;
        html += `<meta property="twitter:url" content="${ogU}">\n`;
        html += `<meta property="twitter:title" content="${ogT}">\n`;
        if (d) html += `<meta property="twitter:description" content="${d}">\n`;
        html += `<meta property="twitter:image" content="${ogI}">\n`;

        outputBox.textContent = html.trim();

        // Update Search Preview
        prevTitle.textContent = t;
        prevDesc.textContent = d;
        prevUrl.textContent = ogU;
    };

    // 2. Listeners
    Object.values(inputs).forEach(el => {
        el.addEventListener('input', generate);
    });

    btnCopy.addEventListener('click', () => {
        const text = outputBox.textContent;
        if (!text) return;

        navigator.clipboard.writeText(text).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => {
                btnCopy.innerHTML = originalText;
            }, 2000);
        });
    });

    // Initial run
    generate();
});
