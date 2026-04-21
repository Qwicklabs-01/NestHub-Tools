/**
 * SVG Optimizer Logic
 * Handles: Minification of SVG markup, size comparison, and live preview
 */

document.addEventListener('DOMContentLoaded', () => {
    const svgInput = document.getElementById('svg-input');
    const svgPreview = document.getElementById('svg-preview');
    const origSizeDisp = document.getElementById('orig-size');
    const optSizeDisp = document.getElementById('opt-size');
    const svgFile = document.getElementById('svg-file');
    const btnCopy = document.getElementById('btn-copy');
    const btnDownload = document.getElementById('btn-download');
    const btnClear = document.getElementById('btn-clear');

    let optimizedCode = '';

    // 1. File Upload
    svgFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            svgInput.value = e.target.result;
            optimize();
        };
        reader.readAsText(file);
    });

    // 2. Optimization Logic
    const optimize = () => {
        let code = svgInput.value.trim();
        if (!code) {
            reset();
            return;
        }

        const origSize = new Blob([code]).size;
        origSizeDisp.textContent = formatBytes(origSize);

        // Core Minification Steps (Simple but effective)
        let clean = code
            .replace(/<!--[\s\S]*?-->/g, '') // Remove comments
            .replace(/<\?xml[\s\S]*?\?>/g, '') // Remove XML header
            .replace(/<!DOCTYPE[\s\S]*?>/g, '') // Remove Doctype
            .replace(/\s+/g, ' ') // Collapse whitespace
            .replace(/>\s+</g, '><') // Remove space between tags
            .trim();

        // Round decimal numbers (e.g. 10.00000001 -> 10)
        clean = clean.replace(/(\d+\.\d{3,})/g, (match) => {
            return parseFloat(parseFloat(match).toFixed(2));
        });

        // Remove typical editor metadata tags
        clean = clean.replace(/metadata[\s\S]*?\/metadata/g, '');
        clean = clean.replace(/defs[\s\S]*?\/defs/g, (match) => {
            if (match.includes('id=')) return match; // Keep defs if they have IDs
            return '';
        });

        optimizedCode = clean;
        
        // Update Preview
        svgPreview.innerHTML = optimizedCode;
        
        // Update Stats
        const optSize = new Blob([optimizedCode]).size;
        const percent = Math.round(((origSize - optSize) / origSize) * 100);
        optSizeDisp.textContent = `${formatBytes(optSize)} (-${percent}%)`;
    };

    const formatBytes = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        return (bytes / 1024).toFixed(2) + ' KB';
    };

    const reset = () => {
        svgPreview.innerHTML = '<i class="fas fa-vector-square fa-4x" style="opacity:0.1;"></i>';
        origSizeDisp.textContent = '0 KB';
        optSizeDisp.textContent = '0 KB (-0%)';
        optimizedCode = '';
    };

    // 3. Event Listeners
    svgInput.addEventListener('input', optimize);

    btnCopy.addEventListener('click', () => {
        if (!optimizedCode) return;
        navigator.clipboard.writeText(optimizedCode).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => btnCopy.innerHTML = originalText, 2000);
        });
    });

    btnDownload.addEventListener('click', () => {
        if (!optimizedCode) return;
        const blob = new Blob([optimizedCode], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'optimized.svg';
        a.click();
        URL.revokeObjectURL(url);
    });

    btnClear.addEventListener('click', () => {
        svgInput.value = '';
        optimize();
    });
});
