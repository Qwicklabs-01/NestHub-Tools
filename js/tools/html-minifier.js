/**
 * HTML Minifier Logic
 * Handles: Code compression via regex and size stats calculation
 */

document.addEventListener('DOMContentLoaded', () => {
    const htmlInput = document.getElementById('html-input');
    const htmlOutput = document.getElementById('html-output');
    const btnMinify = document.getElementById('btn-minify');
    const btnCopy = document.getElementById('btn-copy');
    
    // Stats elements
    const statsArea = document.getElementById('stats-area');
    const savedPct = document.getElementById('saved-pct');
    const savedKb = document.getElementById('saved-kb');
    const labelOrigSize = document.getElementById('label-orig-size');
    const labelMiniSize = document.getElementById('label-mini-size');

    // Options
    const optComments = document.getElementById('opt-comments');
    const optWhitespace = document.getElementById('opt-whitespace');
    const optNewlines = document.getElementById('opt-newlines');

    // 1. Minification Core
    const minify = () => {
        let code = htmlInput.value;
        if (!code) return;

        const originalSize = new Blob([code]).size;
        labelOrigSize.textContent = formatSize(originalSize);

        // a. Remove Comments
        if (optComments.checked) {
            code = code.replace(/<!--[\s\S]*?-->/g, '');
        }

        // b. Collapse Whitespace
        if (optWhitespace.checked) {
            code = code.replace(/\s{2,}/g, ' ');
            code = code.replace(/>\s+</g, '><');
        }

        // c. Remove Newlines
        if (optNewlines.checked) {
            code = code.replace(/\n/g, '');
        }

        code = code.trim();
        htmlOutput.value = code;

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
        const text = htmlOutput.value;
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => { btnCopy.innerHTML = originalText; }, 2000);
        });
    });

    // Auto-update stats on input
    htmlInput.addEventListener('input', () => {
        labelOrigSize.textContent = formatSize(new Blob([htmlInput.value]).size);
    });
});
