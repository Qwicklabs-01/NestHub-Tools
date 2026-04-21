/**
 * QR Code Generator Logic
 * Handles: Real-time QR encoding for various data types using qrcode.js
 */

document.addEventListener('DOMContentLoaded', () => {
    const qrType = document.getElementById('qr-type');
    const qrUrl = document.getElementById('qr-url');
    const qrText = document.getElementById('qr-text');
    const wifiSsid = document.getElementById('wifi-ssid');
    const wifiPass = document.getElementById('wifi-pass');
    
    const colorDark = document.getElementById('qr-color-dark');
    const colorLight = document.getElementById('qr-color-light');
    const btnDownload = document.getElementById('btn-download');
    const qrContainer = document.getElementById('qrcode');

    let qrcode = null;

    // 1. Initialize/Update QR Code
    const updateQRCode = () => {
        const content = getQRContent();
        if (!content) return;

        // Clear previous
        qrContainer.innerHTML = '';

        qrcode = new QRCode(qrContainer, {
            text: content,
            width: 256,
            height: 256,
            colorDark: colorDark.value,
            colorLight: colorLight.value,
            correctLevel: QRCode.CorrectLevel.H
        });
    };

    const getQRContent = () => {
        const type = qrType.value;
        if (type === 'url') return qrUrl.value;
        if (type === 'text') return qrText.value;
        if (type === 'wifi') {
            return `WIFI:T:WPA;S:${wifiSsid.value};P:${wifiPass.value};;`;
        }
        if (type === 'vcard') {
            return `BEGIN:VCARD\nVERSION:3.0\nN:User\nFN:NestHub User\nEND:VCARD`;
        }
        return '';
    };

    // 2. Control Switching
    qrType.addEventListener('change', () => {
        document.querySelectorAll('.qr-input-group').forEach(el => el.style.display = 'none');
        const contentEl = document.getElementById(`content-${qrType.value}`);
        if (contentEl) contentEl.style.display = 'flex';
        updateQRCode();
    });

    // 3. Real-time updates
    [qrUrl, qrText, wifiSsid, wifiPass, colorDark, colorLight].forEach(el => {
        if (el) {
            el.addEventListener('input', () => {
                updateQRCode();
            });
        }
    });

    // 4. Download Logic
    btnDownload.addEventListener('click', () => {
        const img = qrContainer.querySelector('img');
        const canvas = qrContainer.querySelector('canvas');
        
        let url = '';
        if (canvas) {
            url = canvas.toDataURL("image/png");
        } else if (img) {
            url = img.src;
        }

        if (url) {
            const a = document.createElement('a');
            a.href = url;
            a.download = 'qrcode.png';
            a.click();
        }
    });

    // Initial Load
    updateQRCode();
});
