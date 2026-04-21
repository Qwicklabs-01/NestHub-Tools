/**
 * Image Watermarker Logic
 * Handles: Layered drawing on Canvas (Image + Text/Logo) and positioning
 */

document.addEventListener('DOMContentLoaded', () => {
    const mainInput = document.getElementById('main-image-input');
    const logoInput = document.getElementById('logo-input');
    const dropZone = document.getElementById('drop-zone');
    const placeholder = document.getElementById('placeholder-text');
    const canvas = document.getElementById('watermark-canvas');
    const ctx = canvas.getContext('2d');

    const wmTextInput = document.getElementById('wm-text');
    const wmTextOpacity = document.getElementById('wm-text-opacity');
    const wmTextColor = document.getElementById('wm-text-color');
    const wmLogoScale = document.getElementById('wm-logo-scale');
    const wmPosition = document.getElementById('wm-position');
    const btnDownload = document.getElementById('btn-download');

    let baseImg = null;
    let logoImg = null;

    // 1. Loader Logic
    dropZone.addEventListener('click', () => mainInput.click());
    
    mainInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleBase(file);
    });

    logoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleLogo(file);
    });

    const handleBase = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                baseImg = img;
                placeholder.style.display = 'none';
                canvas.style.display = 'block';
                btnDownload.style.display = 'block';
                render();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    const handleLogo = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                logoImg = img;
                render();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    // 2. Rendering Core
    const render = () => {
        if (!baseImg) return;

        // Set dimensions
        canvas.width = baseImg.width;
        canvas.height = baseImg.height;

        // Draw Base
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(baseImg, 0, 0);

        // Draw Text Watermark
        const text = wmTextInput.value.trim();
        if (text) {
            ctx.save();
            ctx.globalAlpha = parseFloat(wmTextOpacity.value);
            ctx.fillStyle = wmTextColor.value;
            ctx.font = `bold ${Math.round(canvas.width / 20)}px sans-serif`;
            
            const metrics = ctx.measureText(text);
            const pos = getPos(metrics.width, parseInt(ctx.font));
            
            ctx.fillText(text, pos.x, pos.y);
            ctx.restore();
        }

        // Draw Logo Watermark
        if (logoImg) {
            ctx.save();
            ctx.globalAlpha = 0.8; // Constant or tied to a UI slider if we add one
            const scale = parseInt(wmLogoScale.value) / 100;
            const logoW = canvas.width * scale;
            const logoH = (logoImg.height / logoImg.width) * logoW;
            
            const pos = getPos(logoW, logoH);
            ctx.drawImage(logoImg, pos.x, pos.y, logoW, logoH);
            ctx.restore();
        }
    };

    const getPos = (w, h) => {
        const p = wmPosition.value;
        const margin = canvas.width * 0.05;
        
        switch (p) {
            case 'bottom-right': return { x: canvas.width - w - margin, y: canvas.height - margin };
            case 'bottom-left': return { x: margin, y: canvas.height - margin };
            case 'top-right': return { x: canvas.width - w - margin, y: margin + h };
            case 'top-left': return { x: margin, y: margin + h };
            case 'center': return { x: (canvas.width - w) / 2, y: (canvas.height + h) / 2 };
            default: return { x: 0, y: 0 };
        }
    };

    // 3. Listeners
    [wmTextInput, wmTextOpacity, wmTextColor, wmLogoScale, wmPosition].forEach(el => {
        el.addEventListener('input', render);
    });

    btnDownload.addEventListener('click', () => {
        const url = canvas.toDataURL('image/jpeg', 0.9);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'watermarked-image.jpg';
        a.click();
    });
});
