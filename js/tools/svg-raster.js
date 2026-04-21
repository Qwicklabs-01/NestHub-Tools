/**
 * SVG to Raster Converter Logic
 * Handles: Higher-DPI rendering of SVG onto Canvas and format export
 */

document.addEventListener('DOMContentLoaded', () => {
    const svgInput = document.getElementById('svg-input');
    const dropZone = document.getElementById('drop-zone');
    const uploadMsg = document.getElementById('upload-msg');
    
    const preview = document.getElementById('raster-preview');
    const dimsInfo = document.getElementById('dims-info');
    const origWDisp = document.getElementById('orig-w');
    const origHDisp = document.getElementById('orig-h');
    
    const scaleFactorInput = document.getElementById('scale-factor');
    const targetFormat = document.getElementById('target-format');
    const btnConvert = document.getElementById('btn-convert');

    let currentSvgText = '';
    let originalW = 0;
    let originalH = 0;
    let currentBlob = null;

    // 1. Loader Logic
    dropZone.addEventListener('click', () => svgInput.click());
    
    svgInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleSvg(file);
    });

    const handleSvg = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            currentSvgText = e.target.result;
            
            // Extract dimensions
            const parser = new DOMParser();
            const svgDoc = parser.parseFromString(currentSvgText, 'image/svg+xml');
            const svgEl = svgDoc.querySelector('svg');
            
            originalW = parseFloat(svgEl.getAttribute('width')) || 300;
            originalH = parseFloat(svgEl.getAttribute('height')) || 150;
            
            // If dimensions missing, try viewBox
            if (!svgEl.getAttribute('width') && svgEl.getAttribute('viewBox')) {
                const viewBox = svgEl.getAttribute('viewBox').split(/[ ,]+/);
                originalW = parseFloat(viewBox[2]);
                originalH = parseFloat(viewBox[3]);
            }
            
            origWDisp.textContent = Math.round(originalW);
            origHDisp.textContent = Math.round(originalH);
            
            uploadMsg.style.display = 'none';
            preview.style.display = 'block';
            dimsInfo.style.display = 'block';
            btnConvert.style.display = 'block';
            
            render();
        };
        reader.readAsText(file);
    };

    // 2. Rendering Core
    const render = async () => {
        if (!currentSvgText) return;

        const scale = parseInt(scaleFactorInput.value);
        const w = originalW * scale;
        const h = originalH * scale;

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        // Create Blob and URL for the SVG
        const blob = new Blob([currentSvgText], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);

        const img = new Image();
        img.onload = () => {
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            
            const format = targetFormat.value;
            canvas.toBlob((resBlob) => {
                currentBlob = resBlob;
                preview.src = URL.createObjectURL(resBlob);
            }, format, 0.9);
            
            URL.revokeObjectURL(url);
        };
        img.src = url;
    };

    // 3. Listeners
    scaleFactorInput.addEventListener('change', render);
    targetFormat.addEventListener('change', render);

    btnConvert.addEventListener('click', () => {
        if (!currentBlob) return;
        const url = URL.createObjectURL(currentBlob);
        const a = document.createElement('a');
        a.href = url;
        const ext = targetFormat.value.split('/')[1];
        a.download = `raster-export-${Math.round(originalW * parseInt(scaleFactorInput.value))}px.${ext}`;
        a.click();
        URL.revokeObjectURL(url);
    });
});
