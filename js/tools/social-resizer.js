/**
 * Social Image Resizer Logic
 * Handles: Image scaling and centering (Cover logic) using HTML5 Canvas
 */

document.addEventListener('DOMContentLoaded', () => {
    const imageInput = document.getElementById('image-input');
    const dropZone = document.getElementById('drop-zone');
    const previewWrap = document.getElementById('preview-wrap');
    const canvas = document.getElementById('preview-canvas');
    const ctx = canvas.getContext('2d');
    
    const presetList = document.getElementById('preset-list');
    const btnDownload = document.getElementById('btn-download');

    let originalImage = null;
    let currentW = 1080;
    let currentH = 1080;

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
                originalImage = img;
                dropZone.style.display = 'none';
                previewWrap.style.display = 'flex';
                btnDownload.style.display = 'block';
                renderPreview();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    // 2. Rendering Logic (Cover/Center Crop)
    const renderPreview = () => {
        if (!originalImage) return;

        // Set internal canvas dimensions to match preset
        canvas.width = currentW;
        canvas.height = currentH;

        // Calculate scaling for "Cover" effect
        const imgRatio = originalImage.width / originalImage.height;
        const targetRatio = currentW / currentH;

        let renderW, renderH, offsetX, offsetY;

        if (imgRatio > targetRatio) {
            // Image is wider than target
            renderH = currentH;
            renderW = currentH * imgRatio;
            offsetX = -(renderW - currentW) / 2;
            offsetY = 0;
        } else {
            // Image is taller than target
            renderW = currentW;
            renderH = currentW / imgRatio;
            offsetX = 0;
            offsetY = -(renderH - currentH) / 2;
        }

        // Clear and Draw
        ctx.clearRect(0, 0, currentW, currentH);
        ctx.drawImage(originalImage, offsetX, offsetY, renderW, renderH);
    };

    // 3. Preset Interaction
    presetList.addEventListener('click', (e) => {
        const item = e.target.closest('.preset-item');
        if (!item) return;

        // UI active state
        document.querySelectorAll('.preset-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        // Update logic
        currentW = parseInt(item.dataset.w);
        currentH = parseInt(item.dataset.h);
        renderPreview();
    });

    // 4. Download
    btnDownload.addEventListener('click', () => {
        if (!canvas) return;
        const url = canvas.toDataURL('image/jpeg', 0.9);
        const a = document.createElement('a');
        a.href = url;
        a.download = `social-post-${currentW}x${currentH}.jpg`;
        a.click();
    });
});
