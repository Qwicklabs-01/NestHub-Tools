/**
 * PDF Page Numberer Logic
 * Handles: Sequential text overlay and coordinate calculation
 */

document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const formPane = document.getElementById('form-pane');
    const fnameDisp = document.getElementById('fname');
    
    const posSel = document.getElementById('pos');
    const startIn = document.getElementById('start');
    const sizeIn = document.getElementById('size');
    const fmtSel = document.getElementById('fmt');
    
    const btnProcess = document.getElementById('btn-process');
    const loading = document.getElementById('loading');

    let currentFile = null;
    let totalPages = 0;

    // Upload
    dropZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            currentFile = file;
            loading.style.display = 'flex';
            try {
                const pdf = await PDFLib.PDFDocument.load(await file.arrayBuffer());
                totalPages = pdf.getPageCount();
                fnameDisp.textContent = `${file.name} (${totalPages} Pages)`;
                formPane.style.display = 'block';
                dropZone.style.display = 'none';
            } catch (err) {
                alert('Error loading PDF. File might be encrypted.');
            } finally {
                loading.style.display = 'none';
            }
        }
    });

    // PROCESS
    btnProcess.addEventListener('click', async () => {
        if (!currentFile) return;
        loading.style.display = 'flex';

        try {
            const { PDFDocument, StandardFonts, rgb } = PDFLib;
            const sourceBytes = await currentFile.arrayBuffer();
            const pdfDoc = await PDFDocument.load(sourceBytes);
            const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
            
            const startNum = parseInt(startIn.value) || 1;
            const fontSize = parseInt(sizeIn.value) || 12;
            const posMode = posSel.value;
            const format = fmtSel.value;

            const pages = pdfDoc.getPages();

            pages.forEach((page, i) => {
                const { width, height } = page.getSize();
                const num = i + startNum;
                let text = num.toString();
                
                if (format === 'pn') text = `Page ${num}`;
                else if (format === 'n-all') text = `${num} of ${totalPages}`;

                const textWidth = font.widthOfTextAtSize(text, fontSize);
                let x = 0, y = 0;
                const margin = 30;

                // Position Logic
                if (posMode.startsWith('B')) y = margin;
                else y = height - margin;

                if (posMode.endsWith('L')) x = margin;
                else if (posMode.endsWith('R')) x = width - margin - textWidth;
                else x = (width / 2) - (textWidth / 2);

                page.drawText(text, {
                    x,
                    y,
                    size: fontSize,
                    font: font,
                    color: rgb(0, 0, 0)
                });
            });

            const bytes = await pdfDoc.save();
            const blob = new Blob([bytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `numbered_${currentFile.name}`;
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
