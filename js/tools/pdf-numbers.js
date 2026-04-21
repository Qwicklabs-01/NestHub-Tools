/**
 * PDF Page Numberer Logic
 * Handles: PDF manipulation via pdf-lib and coordinate calculation
 */

document.addEventListener('DOMContentLoaded', () => {
    const pdfInput = document.getElementById('pdf-input');
    const pdfInfo = document.getElementById('pdf-info');
    const fileNameDisp = document.getElementById('file-name');
    const pageCountDisp = document.getElementById('page-count');
    
    const posSelect = document.getElementById('pos');
    const prefixInput = document.getElementById('prefix');
    const fontSizeInput = document.getElementById('font-size');
    const btnProcess = document.getElementById('btn-process');

    let currentPdfBytes = null;

    // 1. Loader Logic
    pdfInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        fileNameDisp.textContent = file.name;
        const reader = new FileReader();
        reader.onload = async (event) => {
            currentPdfBytes = event.target.result;
            
            try {
                const pdfDoc = await PDFLib.PDFDocument.load(currentPdfBytes);
                pageCountDisp.textContent = `${pdfDoc.getPageCount()} Pages Detected`;
                
                pdfInfo.style.display = 'block';
                btnProcess.style.display = 'block';
                document.getElementById('drop-zone').style.display = 'none';
            } catch (err) {
                alert('Error loading PDF. It might be password protected.');
                console.error(err);
            }
        };
        reader.readAsArrayBuffer(file);
    });

    // 2. Numbering Logic
    const processPdf = async () => {
        if (!currentPdfBytes) return;

        const pdfDoc = await PDFLib.PDFDocument.load(currentPdfBytes);
        const pages = pdfDoc.getPages();
        const font = await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
        
        const size = parseInt(fontSizeInput.value) || 12;
        const prefix = prefixInput.value || '';
        const position = posSelect.value;

        pages.forEach((page, i) => {
            const { width, height } = page.getSize();
            const text = `${prefix}${i + 1}`;
            const textWidth = font.widthOfTextAtSize(text, size);
            
            let x = 0, y = 0;
            const margin = 30;

            // X Coordinate
            if (position.includes('left')) x = margin;
            else if (position.includes('center')) x = (width / 2) - (textWidth / 2);
            else if (position.includes('right')) x = width - textWidth - margin;

            // Y Coordinate
            if (position.includes('bottom')) y = margin;
            else if (position.includes('top')) y = height - size - margin;

            page.drawText(text, {
                x, y, size, font,
                color: PDFLib.rgb(0, 0, 0)
            });
        });

        const pdfBytes = await pdfDoc.save();
        download(pdfBytes, `numbered-${fileNameDisp.textContent}`);
    };

    const download = (bytes, name) => {
        const blob = new Blob([bytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.click();
        URL.revokeObjectURL(url);
    };

    btnProcess.addEventListener('click', processPdf);
});
