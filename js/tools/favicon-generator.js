/**
 * Favicon Generator Logic
 * Handles: Image resizing to multiple icon formats and ZIP bundling
 */

document.addEventListener('DOMContentLoaded', () => {
    const imageInput = document.getElementById('image-input');
    const dropZone = document.getElementById('drop-zone');
    const sourcePreviewWrap = document.getElementById('source-preview-wrap');
    const sourcePreview = document.getElementById('source-preview');
    const outputList = document.getElementById('output-list');
    const btnDownloadAll = document.getElementById('btn-download-all');

    const SIZES = [
        { name: 'favicon-16x16.png', size: 16 },
        { name: 'favicon-32x32.png', size: 32 },
        { name: 'apple-touch-icon.png', size: 180 },
        { name: 'android-chrome-192x192.png', size: 192 },
        { name: 'android-chrome-512x512.png', size: 512 }
    ];

    let generatedBlobs = [];

    // 1. Loader Logic
    dropZone.addEventListener('click', () => imageInput.click());
    
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleImage(file);
    });

    const handleImage = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                sourcePreview.src = img.src;
                sourcePreviewWrap.style.display = 'block';
                generateIcons(img);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    // 2. Generation Logic
    const generateIcons = (img) => {
        outputList.innerHTML = '';
        generatedBlobs = [];
        btnDownloadAll.style.display = 'block';

        SIZES.forEach(spec => {
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = spec.size;
            const ctx = canvas.getContext('2d');
            
            // Draw centered and scaled
            ctx.drawImage(img, 0, 0, spec.size, spec.size);

            const dataUrl = canvas.toDataURL('image/png');
            
            // UI Element
            const item = document.createElement('div');
            item.className = 'icon-item reveal';
            item.innerHTML = `
                <div class="icon-preview"><img src="${dataUrl}"></div>
                <div class="icon-info">
                    <div class="name">${spec.name}</div>
                    <div class="size">${spec.size} x ${spec.size} px</div>
                </div>
                <button class="btn-sm" style="padding:5px 10px; border-radius:4px; border:1px solid #ddd; cursor:pointer;" onclick="downloadSingle('${dataUrl}', '${spec.name}')">
                    <i class="fas fa-download"></i>
                </button>
            `;
            outputList.appendChild(item);

            // Store for ZIP
            canvas.toBlob((blob) => {
                generatedBlobs.push({ name: spec.name, blob: blob });
            });
        });
    };

    // 3. ZIP functionality
    btnDownloadAll.addEventListener('click', async () => {
        if (generatedBlobs.length === 0) return;

        const zip = new JSZip();
        generatedBlobs.forEach(item => {
            zip.file(item.name, item.blob);
        });

        // Add a legacy favicon.ico (using the 32x32 blob)
        const fav32 = generatedBlobs.find(b => b.name === 'favicon-32x32.png');
        if (fav32) {
            zip.file('favicon.ico', fav32.blob);
        }

        const content = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(content);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'favicon-package.zip';
        a.click();
        URL.revokeObjectURL(url);
    });

    // Helper for single download
    window.downloadSingle = (url, name) => {
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.click();
    };
});
