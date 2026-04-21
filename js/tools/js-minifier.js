/**
 * JS Minifier Logic (Lite)
 * Handles: Basic JavaScript compression via comment and whitespace removal
 */

document.addEventListener('DOMContentLoaded', () => {
    const jsInput = document.getElementById('js-input');
    const jsOutput = document.getElementById('js-output');
    const btnMinify = document.getElementById('btn-minify');
    const btnCopy = document.getElementById('btn-copy');
    
    const statsArea = document.getElementById('stats-area');
    const savedPct = document.getElementById('saved-pct');
    const savedKb = document.getElementById('saved-kb');
    
    const labelOrigSize = document.getElementById('label-orig-size');
    const labelMiniSize = document.getElementById('label-mini-size');

    // 1. Minification Core
    const minify = () => {
        let code = jsInput.value;
        if (!code) return;

        const originalSize = new Blob([code]).size;
        labelOrigSize.textContent = formatSize(originalSize);

        // a. Remove multi-line comments
        code = code.replace(/\/\*[\s\S]*?\*\//g, '');

        // b. Remove single-line comments (Safety check for http:// strings)
        // This is a simple regex for the 'lite' version
        code = code.replace(/([^:])\/\/.*/g, '$1');

        // c. Remove newlines and collapse spaces
        code = code.split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0)
            .join(' ');
            
        code = code.replace(/\s{2,}/g, ' ');

        // d. Remove spaces around common operators (safe set)
        code = code.replace(/\s?({|}|=|;|\+|-|,)\s?/g, '$1');

        code = code.trim();
        jsOutput.value = code;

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
        const text = jsOutput.value;
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => { btnCopy.innerHTML = originalText; }, 2000);
        });
    });

    jsInput.addEventListener('input', () => {
        labelOrigSize.textContent = formatSize(new Blob([jsInput.value]).size);
    });
});
