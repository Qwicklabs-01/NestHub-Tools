/**
 * PSD Converter & Viewer Logic
 * Handles: Parsing PSD files using psd.js and rendering to canvas
 */

document.addEventListener('DOMContentLoaded', () => {
    const PSD = window.PSD;

    const psdInput = document.getElementById('psd-input');
    const dropZone = document.getElementById('drop-zone');
    const previewPanel = document.getElementById('preview-panel');
    const exportBar = document.getElementById('export-bar');
    const layerList = document.getElementById('layer-list');
    const canvas = document.getElementById('psd-canvas');

    // 1. Upload Handling
    dropZone.addEventListener('click', () => psdInput.click());
    
    psdInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handlePSD(file);
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--accent-primary)';
    });
    
    dropZone.addEventListener('dragleave', () => {
        dropZone.style.borderColor = 'var(--border-color)';
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--border-color)';
        const file = e.dataTransfer.files[0];
        if (file && file.name.endsWith('.psd')) handlePSD(file);
    });

    // 2. Core PSD Processing
    const handlePSD = (file) => {
        dropZone.innerHTML = '<i class="fas fa-spinner fa-spin"></i><h3>Parsing PSD...</h3><p>This may take a moment for large files.</p>';
        
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const psd = new PSD(new Uint8Array(e.target.result));
                psd.parse();

                // Render to Canvas
                const psdCanvas = psd.image.toCanvas();
                canvas.width = psdCanvas.width;
                canvas.height = psdCanvas.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(psdCanvas, 0, 0);

                // Populate Layers
                renderLayerTree(psd.tree().children());

                // UI Updates
                dropZone.style.display = 'none';
                previewPanel.style.display = 'grid';
                exportBar.style.display = 'flex';

            } catch (err) {
                console.error(err);
                alert('Error parsing PSD: ' + err.message);
                location.reload();
            }
        };
        reader.readAsArrayBuffer(file);
    };

    const renderLayerTree = (children) => {
        layerList.innerHTML = '<h4 style="margin-bottom:15px; font-size:0.9rem;">Layers</h4>';
        children.reverse().forEach(layer => {
            const item = document.createElement('div');
            item.className = 'layer-item';
            item.innerHTML = `
                <span>${layer.name || 'Untitled Layer'}</span>
                <i class="fas ${layer.visible() ? 'fa-eye' : 'fa-eye-slash'}" style="opacity:0.5;"></i>
            `;
            layerList.appendChild(item);
        });
    };

    // 3. Export Functionality
    const exportImage = (format) => {
        const mime = format === 'png' ? 'image/png' : 'image/jpeg';
        const url = canvas.toDataURL(mime, 0.9);
        const a = document.createElement('a');
        a.href = url;
        a.download = `exported_design.${format}`;
        a.click();
    };

    document.getElementById('btn-png').onclick = () => exportImage('png');
    document.getElementById('btn-jpg').onclick = () => exportImage('jpg');
});
