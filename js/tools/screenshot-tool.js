/**
 * Screenshot & Web Capture Logic
 * Handles: URL fetching/proxy, Rendering via html2canvas, and Exports
 */

document.addEventListener('DOMContentLoaded', () => {
    const { jsPDF } = window.jspdf;
    
    const captureMode = document.getElementById('capture-mode');
    const targetUrl = document.getElementById('target-url');
    const exportFormat = document.getElementById('export-format');
    const deviceScale = document.getElementById('device-scale');
    const btnCapture = document.getElementById('btn-capture');
    
    const previewImg = document.getElementById('preview-canvas');
    const placeholder = document.getElementById('placeholder-msg');

    // 1. Capture Logic
    btnCapture.addEventListener('click', async () => {
        const url = targetUrl.value.trim();
        if (!url && captureMode.value === 'url') return alert('Please enter a URL');

        btnCapture.disabled = true;
        btnCapture.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Capturing...';

        try {
            let elementToCapture;

            if (captureMode.value === 'url') {
                elementToCapture = await createRemotePreview(url);
            } else {
                elementToCapture = document.body; // Fallback to current page
            }

            const canvas = await html2canvas(elementToCapture, {
                useCORS: true,
                scale: parseInt(deviceScale.value),
                allowTaint: true,
                logging: false,
                width: 1200, // Fixed width for better layout
                windowWidth: 1200
            });

            handleExport(canvas);
            
            // Clean up if we created a remote preview
            if (captureMode.value === 'url') {
                document.body.removeChild(elementToCapture);
            }

        } catch (err) {
            console.error(err);
            alert('Capture failed. This might be due to security restrictions on the target website.');
        } finally {
            btnCapture.disabled = false;
            btnCapture.innerHTML = 'Capture & Download';
        }
    });

    // 2. Remote Preview (using a proxy)
    const createRemotePreview = async (url) => {
        // We use a CORS proxy to fetch the HTML
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
        const res = await fetch(proxyUrl);
        const data = await res.json();
        
        const tempDiv = document.createElement('div');
        tempDiv.style.position = 'absolute';
        tempDiv.style.left = '-9999px';
        tempDiv.style.top = '0';
        tempDiv.style.width = '1200px';
        tempDiv.innerHTML = data.contents;
        
        // Rewrite asset paths to absolute (very basic)
        const baseUrl = new URL(url).origin;
        tempDiv.querySelectorAll('img, link, script').forEach(el => {
            if (el.src && el.src.startsWith('/')) el.src = baseUrl + el.src;
            if (el.href && el.href.startsWith('/')) el.href = baseUrl + el.href;
        });

        document.body.appendChild(tempDiv);
        return tempDiv;
    };

    // 3. Export Logic
    const handleExport = (canvas) => {
        const format = exportFormat.value;
        const imgData = canvas.toDataURL(format === 'pdf' ? 'image/jpeg' : `image/${format}`);

        // Update Preview
        previewImg.src = imgData;
        previewImg.style.display = 'block';
        placeholder.style.display = 'none';

        if (format === 'pdf') {
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            const ratio = canvas.width / canvas.height;
            const width = pageWidth - 20;
            const height = width / ratio;

            pdf.addImage(imgData, 'JPEG', 10, 10, width, height);
            pdf.save('capture.pdf');
        } else {
            const a = document.createElement('a');
            a.href = imgData;
            a.download = `capture.${format}`;
            a.click();
        }
    };
});
