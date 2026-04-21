/**
 * CSS Minifier Logic
 * Handles: CSS compression via regex/string manipulation
 */

document.addEventListener('DOMContentLoaded', () => {
    const cssInput = document.getElementById('css-input');
    const cssOutput = document.getElementById('css-output');
    const btnMinify = document.getElementById('btn-minify');
    const btnCopy = document.getElementById('btn-copy');
    
    const statsArea = document.getElementById('stats-area');
    const savedPct = document.getElementById('saved-pct');
    const savedKb = document.getElementById('saved-kb');
    
    const labelOrigSize = document.getElementById('label-orig-size');
    const labelMiniSize = document.getElementById('label-mini-size');

    // 1. Minification Core
    const minify = () => {
        let code = cssInput.value;
        if (!code) return;

        const originalSize = new Blob([code]).size;
        labelOrigSize.textContent = formatSize(originalSize);

        // a. Remove multi-line comments
        code = code.replace(/\/\*[\s\S]*?\*\//g, '');

        // b. Remove newlines and tabs
        code = code.replace(/\n|\t/g, '');

        // c. Collapse multiple spaces
        code = code.replace(/\s{2,}/g, ' ');

        // d. Remove spaces around structural characters
        code = code.replace(/\s?({|}|:|;|,)\s?/g, '$1');

        // e. Remove optional semicolon before closing brace
        code = code.replace(/;}/g, '}');

        code = code.trim();
        cssOutput.value = code;

        const minifiedSize = new Blob([code]).size;
        labelMiniSize.textContent = formatSize(minifiedSize);

        // Stats
        if (originalSize > 0) {
            const saved = originalSize - minifiedSize;
            const pct = ((saved / originalSize) * 100).toFixed(1);
            savedPct.textContent = pct + '%';
            savedKb.textContent = (saved / 1024).toFixed(2);
            statsArea.style.display = 'block';
        }
    };

    const formatSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        return (bytes / 1024).toFixed(2) + ' KB';
    };

    // 2. Listeners
    btnMinify.addEventListener('click', minify);
    
    btnCopy.addEventListener('click', () => {
        const text = cssOutput.value;
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => { btnCopy.innerHTML = originalText; }, 2000);
        });
    });

    htmlInput.addEventListener('input', () => {
        labelOrigSize.textContent = formatSize(new Blob([cssInput.value]).size);
    });
});
