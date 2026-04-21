/**
 * PDF Watermarker Logic
 * Handles: Transparent text overlays and center-point calculation
 */

document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const settingsPane = document.getElementById('settings-pane');
    const filenameDisp = document.getElementById('filename');
    
    const textIn = document.getElementById('watermark-text');
    const opacityIn = document.getElementById('opacity');
    const angleIn = document.getElementById('angle');
    const sizeIn = document.getElementById('size');
    const colorSel = document.getElementById('color');
    
    const btnApply = document.getElementById('btn-apply');
    const loading = document.getElementById('loading');

    let currentFile = null;

    // Color mapper
    const getRGB = (name) => {
        const { rgb } = PDFLib;
        switch(name) {
            case 'red': return rgb(0.9, 0.1, 0.1);
            case 'blue': return rgb(0.1, 0.1, 0.9);
            case 'black': return rgb(0, 0, 0);
            default: return rgb(0.5, 0.5, 0.5); // gray
        }
    };

    // Upload
    dropZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            currentFile = file;
            loading.style.display = 'flex';
            try {
                const pdf = await PDFLib.PDFDocument.load(await file.arrayBuffer());
                const count = pdf.getPageCount();
                filenameDisp.textContent = `${file.name} (${count} Pages)`;
                settingsPane.style.display = 'block';
                dropZone.style.display = 'none';
            } catch (err) {
                alert('Error loading PDF. File might be encrypted.');
            } finally {
                loading.style.display = 'none';
            }
        }
    });

    // APPLY
    btnApply.addEventListener('click', async () => {
        if (!currentFile) return;
        loading.style.display = 'flex';

        try {
            const { PDFDocument, StandardFonts, degrees } = PDFLib;
            const sourceBytes = await currentFile.arrayBuffer();
            const pdfDoc = await PDFDocument.load(sourceBytes);
            const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
            
            const text = textIn.value || 'CONFIDENTIAL';
            const opacity = parseFloat(opacityIn.value) || 0.3;
            const angle = parseInt(angleIn.value) || 45;
            const size = parseInt(sizeIn.value) || 60;
            const color = getRGB(colorSel.value);

            const pages = pdfDoc.getPages();

            pages.forEach(page => {
                const { width, height } = page.getSize();
                const textWidth = font.widthOfTextAtSize(text, size);
                const textHeight = size; // Approx

                // Draw at center
                page.drawText(text, {
                    x: (width / 2) - (textWidth / 2) * Math.cos(angle * Math.PI / 180),
                    y: (height / 2) - (textWidth / 2) * Math.sin(angle * Math.PI / 180),
                    size: size,
                    font: font,
                    color: color,
                    opacity: opacity,
                    rotate: degrees(angle),
                });
            });

            const bytes = await pdfDoc.save();
            const blob = new Blob([bytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `watermarked_${currentFile.name}`;
            a.click();
            URL.revokeObjectURL(url);

        } catch (err) {
            console.error(err);
            alert(`Process failed: ${err.message}`);
        } finally {
            loading.style.display = 'none';
        }
    });
});
