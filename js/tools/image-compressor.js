/**
 * Image Compressor Logic
 * Handles: Quality-based compression using Canvas.toBlob()
 */

document.addEventListener('DOMContentLoaded', () => {
    const imageInput = document.getElementById('image-input');
    const dropZone = document.getElementById('drop-zone');
    const uploadMsg = document.getElementById('upload-msg');
    
    const preview = document.getElementById('compressed-preview');
    const statsBar = document.getElementById('stats-bar');
    const sizeOrigDisp = document.getElementById('size-orig');
    const sizeNewDisp = document.getElementById('size-new');
    const sizeSavedDisp = document.getElementById('size-saved');
    
    const qualitySlider = document.getElementById('quality-slider');
    const qVal = document.getElementById('q-val');
    const targetFormat = document.getElementById('target-format');
    const btnDownload = document.getElementById('btn-download');

    let originalImg = null;
    let originalSize = 0;
    let originalType = '';
    let currentBlob = null;

    // 1. Loader Logic
    dropZone.addEventListener('click', () => imageInput.click());
    
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleImage(file);
    });

    const handleImage = (file) => {
        originalSize = file.size;
        originalType = file.type;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                originalImg = img;
                uploadMsg.style.display = 'none';
                preview.style.display = 'block';
                statsBar.style.display = 'grid';
                btnDownload.style.display = 'block';
                
                sizeOrigDisp.textContent = formatSize(originalSize);
                compress();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    // 2. Compression Logic
    const compress = () => {
        if (!originalImg) return;

        const canvas = document.createElement('canvas');
        canvas.width = originalImg.width;
        canvas.height = originalImg.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(originalImg, 0, 0);

        const quality = parseInt(qualitySlider.value) / 100;
        let format = targetFormat.value;
        if (format === 'original') format = originalType;

        canvas.toBlob((blob) => {
            currentBlob = blob;
            const url = URL.createObjectURL(blob);
            preview.src = url;
            
            // Updates Stats
            sizeNewDisp.textContent = formatSize(blob.size);
            const saved = ((originalSize - blob.size) / originalSize * 100).toFixed(1);
            sizeSavedDisp.textContent = saved + '%';
            sizeSavedDisp.style.color = saved >= 0 ? '#2ecc71' : '#e74c3c';
        }, format, quality);
    };

    // 3. UI Helpers
    const formatSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / 1048576).toFixed(1) + ' MB';
    };

    // 4. Listeners
    qualitySlider.addEventListener('input', (e) => {
        qVal.textContent = e.target.value;
    });

    // Debounced compression for smooth slider interaction
    let timeout;
    qualitySlider.addEventListener('input', () => {
        clearTimeout(timeout);
        timeout = setTimeout(compress, 100);
    });

    targetFormat.addEventListener('change', compress);

    btnDownload.addEventListener('click', () => {
        if (!currentBlob) return;
        const url = URL.createObjectURL(currentBlob);
        const a = document.createElement('a');
        a.href = url;
        const ext = targetFormat.value === 'original' ? originalType.split('/')[1] : targetFormat.value.split('/')[1];
        a.download = `optimized-image.${ext}`;
        a.click();
        URL.revokeObjectURL(url);
    });
});
