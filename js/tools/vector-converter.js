/**
 * Vector Converter Logic
 * Handles: SVG to Raster (PNG/JPG) and PDF conversion with high-res scaling
 */

document.addEventListener('DOMContentLoaded', () => {
    const { jsPDF } = window.jspdf;
    
    const svgFile = document.getElementById('svg-file');
    const svgRaw = document.getElementById('svg-raw');
    const previewWrap = document.getElementById('svg-preview-wrap');
    const dropZone = document.getElementById('drop-zone');
    
    const exportFormat = document.getElementById('export-format');
    const exportScale = document.getElementById('export-scale');
    const exportBg = document.getElementById('export-bg');
    const btnConvert = document.getElementById('btn-convert');

    let currentSvgCode = '';

    // 1. Input Handling
    dropZone.addEventListener('click', () => svgFile.click());
    
    svgFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            currentSvgCode = e.target.result;
            svgRaw.value = currentSvgCode;
            updatePreview();
        };
        reader.readAsText(file);
    });

    svgRaw.addEventListener('input', () => {
        currentSvgCode = svgRaw.value.trim();
        updatePreview();
    });

    const updatePreview = () => {
        if (!currentSvgCode) return;
        previewWrap.innerHTML = currentSvgCode;
        // Ensure SVG has proper scaling attributes
        const svgEl = previewWrap.querySelector('svg');
        if (svgEl) {
            svgEl.style.width = '200px'; // Set preview size
            svgEl.style.height = 'auto';
        }
    };

    // 2. Conversion Core
    btnConvert.addEventListener('click', async () => {
        if (!currentSvgCode) return alert('Please provide an SVG first');

        btnConvert.disabled = true;
        btnConvert.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Converting...';

        try {
            const svgEl = previewWrap.querySelector('svg');
            const scale = parseInt(exportScale.value);
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            // Get original dimensions
            const bbox = svgEl.getBBox ? svgEl.getBBox() : { width: 300, height: 300 };
            const width = (svgEl.viewBox.baseVal.width || svgEl.width.baseVal.value || bbox.width) * scale;
            const height = (svgEl.viewBox.baseVal.height || svgEl.height.baseVal.value || bbox.height) * scale;

            canvas.width = width;
            canvas.height = height;

            // Handle Background
            if (exportBg.value !== 'transparent') {
                ctx.fillStyle = exportBg.value;
                ctx.fillRect(0, 0, width, height);
            }

            // Draw SVG to Canvas
            const img = new Image();
            const svgBlob = new Blob([currentSvgCode], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(svgBlob);

            img.onload = () => {
                ctx.drawImage(img, 0, 0, width, height);
                handleExport(canvas);
                URL.revokeObjectURL(url);
            };
            img.src = url;

        } catch (err) {
            console.error(err);
            alert('Conversion failed. Ensure the SVG code is valid.');
        } finally {
            btnConvert.disabled = false;
            btnConvert.innerHTML = 'Convert and Download';
        }
    });

    // 3. Export Logic
    const handleExport = (canvas) => {
        const format = exportFormat.value;

        if (format === 'pdf') {
            const imgData = canvas.toDataURL('image/jpeg', 0.95);
            const pdf = new jsPDF(canvas.width > canvas.height ? 'l' : 'p', 'mm', 'a4');
            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            const ratio = canvas.width / canvas.height;
            let w = pageWidth - 20;
            let h = w / ratio;
            
            if (h > pageHeight - 20) {
                h = pageHeight - 20;
                w = h * ratio;
            }

            pdf.addImage(imgData, 'JPEG', 10, 10, w, h);
            pdf.save('vector_export.pdf');
        } else {
            const mime = format === 'png' ? 'image/png' : 'image/jpeg';
            const imgData = canvas.toDataURL(mime, 0.95);
            const a = document.createElement('a');
            a.href = imgData;
            a.download = `vector_export.${format}`;
            a.click();
        }
    };
});
