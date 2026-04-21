/**
 * Regex Tester Logic
 * Handles: Real-time highlighting via overlapping transparent elements and regex analysis
 */

document.addEventListener('DOMContentLoaded', () => {
    const patternInput = document.getElementById('regex-pattern');
    const flagsInputs = document.querySelectorAll('.regex-flag');
    const testData = document.getElementById('test-data');
    const backdrop = document.getElementById('highlight-backdrop');
    const matchResults = document.getElementById('match-results');

    // 1. Core Logic: Matching and Highlighting
    const update = () => {
        const pattern = patternInput.value;
        const testText = testData.value;
        
        // Get flags
        let flags = '';
        flagsInputs.forEach(f => { if(f.checked) flags += f.value; });

        if (!pattern) {
            backdrop.innerHTML = escapeHtml(testText);
            matchResults.innerHTML = '<p style="opacity:0.5; font-size:0.8rem;">Enter a pattern to start...</p>';
            patternInput.parentElement.style.borderColor = 'var(--border-color)';
            return;
        }

        try {
            const regex = new RegExp(pattern, flags);
            patternInput.parentElement.style.borderColor = 'var(--accent-primary)';
            
            const matches = Array.from(testText.matchAll(regex));
            
            // a. Visual Highlighting
            let highlighted = '';
            let lastIndex = 0;

            matches.forEach((match, i) => {
                // Prevent infinite loops on zero-length matches
                if (match.index === regex.lastIndex && match[0].length === 0) {
                    regex.lastIndex++;
                }

                highlighted += escapeHtml(testText.substring(lastIndex, match.index));
                highlighted += `<mark>${escapeHtml(match[0])}</mark>`;
                lastIndex = match.index + match[0].length;
            });
            highlighted += escapeHtml(testText.substring(lastIndex));
            backdrop.innerHTML = highlighted + '\n'; // Add newline for scroll alignment

            // b. Results Sidebar
            if (matches.length === 0) {
                matchResults.innerHTML = '<p style="opacity:0.5; font-size:0.8rem;">No matches found.</p>';
            } else {
                let html = `<div style="margin-bottom:10px; font-weight:700; color:var(--accent-primary);">${matches.length} matches found</div>`;
                matches.slice(0, 50).forEach((match, i) => {
                    html += `
                        <div class="match-card">
                            <span class="match-num">Match ${i + 1} (Index: ${match.index})</span>
                            <div style="word-break:break-all;">"${match[0]}"</div>
                            ${match.length > 1 ? `<div style="font-size:0.7rem; margin-top:5px; opacity:0.7;">Groups: ${match.slice(1).join(', ')}</div>` : ''}
                        </div>
                    `;
                });
                if (matches.length > 50) html += '<p style="font-size:0.7rem; opacity:0.5;">Showing first 50 matches...</p>';
                matchResults.innerHTML = html;
            }
        } catch (e) {
            patternInput.parentElement.style.borderColor = '#e74c3c';
            backdrop.innerHTML = escapeHtml(testText);
            matchResults.innerHTML = `<p style="color:#e74c3c; font-size:0.8rem;"><b>Invalid Regex:</b><br>${e.message}</p>`;
        }
    };

    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    // 2. Sync Scrolling
    testData.addEventListener('scroll', () => {
        backdrop.scrollTop = testData.scrollTop;
    });

    // 3. Listeners
    patternInput.addEventListener('input', update);
    testData.addEventListener('input', update);
    flagsInputs.forEach(f => f.addEventListener('change', update));

    // Initial run
    update();
});
