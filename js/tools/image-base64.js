/**
 * Base64 Image Encoder Logic
 * Handles: Image-to-Base64 conversion and multi-snippet generation
 */

document.addEventListener('DOMContentLoaded', () => {
    const imgInput = document.getElementById('img-input');
    const previewImg = document.getElementById('preview-img');
    const uploadMsg = document.getElementById('upload-msg');
    const statsArea = document.getElementById('stats-area');
    const outputArea = document.getElementById('output-area');
    const placeholderMsg = document.getElementById('placeholder-msg');
    
    const sizeOrigDisp = document.getElementById('size-orig');
    const sizeB64Disp = document.getElementById('size-b64');
    
    const b64Output = document.getElementById('b64-output');
    const btnCopy = document.getElementById('btn-copy');
    
    const tabBtns = document.querySelectorAll('.tab-btn');

    let fullDataUri = '';
    let rawBase64 = '';
    let currentFormat = 'uri';
    let mimeType = '';

    // 1. Loader Logic
    imgInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleImage(file);
    });

    const handleImage = (file) => {
        mimeType = file.type;
        const originalSize = file.size;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            fullDataUri = e.target.result;
            rawBase64 = fullDataUri.split(',')[1];
            
            // UI Updates
            previewImg.src = fullDataUri;
            previewImg.style.display = 'block';
            uploadMsg.style.display = 'none';
            statsArea.style.display = 'grid';
            outputArea.style.display = 'block';
            placeholderMsg.style.display = 'none';
            
            sizeOrigDisp.textContent = formatSize(originalSize);
            sizeB64Disp.textContent = formatSize(new Blob([fullDataUri]).size);
            
            updateOutput();
        };
        reader.readAsDataURL(file);
    };

    // 2. Output Logic
    const updateOutput = () => {
        let content = '';
        switch (currentFormat) {
            case 'uri':
                content = fullDataUri;
                break;
            case 'raw':
                content = rawBase64;
                break;
            case 'img':
                content = `<img src="${fullDataUri}" alt="Base64 Image">`;
                break;
            case 'css':
                content = `.your-class {\n  background-image: url('${fullDataUri}');\n}`;
                break;
            case 'scss':
                content = `$embedded-image: "${fullDataUri}";\n\n.element {\n  background-image: url($embedded-image);\n}`;
                break;
        }
        b64Output.textContent = content;
    };

    const formatSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        return (bytes / 1024).toFixed(1) + ' KB';
    };

    // 3. Listeners
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFormat = btn.dataset.format;
            updateOutput();
        });
    });

    btnCopy.addEventListener('click', () => {
        const text = b64Output.textContent;
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => { btnCopy.innerHTML = originalText; }, 2000);
        });
    });
});
