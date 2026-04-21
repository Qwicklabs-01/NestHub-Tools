/**
 * HTTP Header Explainer Logic
 * Handles: Raw string parsing, dictionary lookup, and security auditing
 */

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('headers-input');
    const tbody = document.getElementById('headers-tbody');
    const resultsArea = document.getElementById('results-area');
    const auditSummary = document.getElementById('audit-summary');

    const headerGuide = {
        "content-security-policy": { 
            desc: "Defines which resources (scripts, styles, etc.) a browser is allowed to load for a given page.", 
            tip: "High priority for preventing XSS attacks." 
        },
        "strict-transport-security": { 
            desc: "Informs the browser that it should only communicate with the server using HTTPS.", 
            tip: "Crucial for preventing MITM and protocol downgrade attacks." 
        },
        "cache-control": { 
            desc: "Directives for caching mechanisms in both browsers and shared caches (CDNs).", 
            tip: "Use 'no-cache' for dynamic content and long max-age for static assets." 
        },
        "content-type": { 
            desc: "Tells the browser the media type of the resource (e.g., text/html, application/json).", 
            tip: "Always ensure this matches the actual payload to avoid sniffing vulnerabilities." 
        },
        "x-frame-options": { 
            desc: "Indicates whether a browser should be allowed to render a page in a <frame> or <iframe>.", 
            tip: "Use 'DENY' or 'SAMEORIGIN' to prevent clickjacking." 
        },
        "x-content-type-options": { 
            desc: "Prevents the browser from 'sniffing' the content type and forces it to stick with the declared header.", 
            tip: "Set to 'nosniff' for better security." 
        },
        "referrer-policy": { 
            desc: "Controls how much referrer information should be included with requests.", 
            tip: "'strict-origin-when-cross-origin' is a good balance between privacy and utility." 
        },
        "access-control-allow-origin": { 
            desc: "Part of the CORS mechanism, defines which origins are allowed to access the server resources.", 
            tip: "Avoid '*' for authenticated APIs; use specific domains instead." 
        }
    };

    const audit = (headers) => {
        const found = Object.keys(headers).map(k => k.toLowerCase());
        const critical = [
            { name: "Content-Security-Policy", key: "content-security-policy" },
            { name: "Strict-Transport-Security", key: "strict-transport-security" },
            { name: "X-Frame-Options", key: "x-frame-options" }
        ];

        auditSummary.innerHTML = '';
        critical.forEach(c => {
            const hasIt = found.includes(c.key);
            const card = document.createElement('div');
            card.className = `summary-card ${hasIt ? 'pass' : 'warn'}`;
            card.innerHTML = `
                <h4>${c.name}</h4>
                <p>${hasIt ? '<i class="fas fa-check-circle"></i> Enabled' : '<i class="fas fa-exclamation-triangle"></i> Missing'}</p>
            `;
            auditSummary.appendChild(card);
        });
    };

    const parse = () => {
        const raw = input.value.trim();
        if (!raw) {
            resultsArea.style.display = 'none';
            auditSummary.innerHTML = '';
            return;
        }

        const lines = raw.split(/\r?\n/);
        const headers = {};
        
        lines.forEach(line => {
            const parts = line.split(/:\s(.+)/);
            if (parts.length >= 2) {
                const key = parts[0].trim();
                const val = parts[1].trim();
                headers[key] = val;
            }
        });

        if (Object.keys(headers).length === 0) return;

        resultsArea.style.display = 'block';
        tbody.innerHTML = '';

        Object.entries(headers).forEach(([key, val]) => {
            const guide = headerGuide[key.toLowerCase()] || { desc: "Custom or less common header.", tip: "Consult official MDN documentation for details." };
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><span class="header-key">${key}</span></td>
                <td>
                    <div class="header-val">${val}</div>
                    <div class="header-desc"><b>Function:</b> ${guide.desc}</div>
                    <div class="header-desc"><b>Best Practice:</b> ${guide.tip}</div>
                </td>
            `;
            tbody.appendChild(row);
        });

        audit(headers);
    };

    // Listeners
    input.addEventListener('input', parse);

});
