/**
 * Image Converter Logic
 * Handles: Local image conversion using Canvas API
 */

document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const imageInput = document.getElementById('image-input');
    const converterUI = document.getElementById('converter-ui');
    const preview = document.getElementById('preview');
    const origName = document.getElementById('orig-name');
    const origSize = document.getElementById('orig-size');
    const targetFormat = document.getElementById('target-format');
    const qualityRange = document.getElementById('quality-range');
    const qualityVal = document.getElementById('quality-val');
    const qualityGroup = document.getElementById('quality-group');
    const convertBtn = document.getElementById('convert-btn');

    let currentImage = null;
    let currentFileName = '';

    // 1. Upload Handling
    dropZone.addEventListener('click', () => imageInput.click());
    
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleFile(file);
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
        if (file && file.type.startsWith('image/')) handleFile(file);
    });

    const handleFile = (file) => {
        currentFileName = file.name;
        const reader = new FileReader();
        reader.onload = (e) => {
            currentImage = new Image();
            currentImage.onload = () => {
                preview.src = e.target.result;
                origName.textContent = file.name;
                origSize.textContent = (file.size / 1024 / 1024).toFixed(2) + ' MB';
                converterUI.style.display = 'block';
                dropZone.style.display = 'none';
            };
            currentImage.src = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    // 2. Control Logic
    targetFormat.addEventListener('change', (e) => {
        const format = e.target.value;
        // Quality only applies to JPEG and WEBP
        if (format === 'image/jpeg' || format === 'image/webp') {
            qualityGroup.style.display = 'block';
        } else {
            qualityGroup.style.display = 'none';
        }
    });

    qualityRange.addEventListener('input', (e) => {
        qualityVal.textContent = e.target.value;
    });

    // 3. Conversion Logic
    convertBtn.addEventListener('click', () => {
        if (!currentImage) return;

        const canvas = document.createElement('canvas');
        canvas.width = currentImage.width;
        canvas.height = currentImage.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(currentImage, 0, 0);

        const mimeType = targetFormat.value;
        const quality = parseInt(qualityRange.value) / 100;

        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            const formatExt = mimeType.split('/')[1].replace('jpeg', 'jpg');
            const newName = currentFileName.substring(0, currentFileName.lastIndexOf('.')) + '.' + formatExt;
            
            a.href = url;
            a.download = newName;
            a.click();
            URL.revokeObjectURL(url);
        }, mimeType, quality);
    });
});
