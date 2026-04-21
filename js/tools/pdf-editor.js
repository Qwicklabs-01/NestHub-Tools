/**
 * PDF Editor Tool Logic
 * Handles: Rendering (pdf.js), Annotations, and Saving (pdf-lib)
 */

document.addEventListener('DOMContentLoaded', () => {
    // PDF.js settings
    const pdfjsLib = window['pdfjs-dist/build/pdf'];
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    const canvas = document.getElementById('pdf-canvas');
    const ctx = canvas.getContext('2d');
    const uploadInput = document.getElementById('pdf-upload');
    const placeholder = document.getElementById('placeholder');
    const canvasContainer = document.getElementById('canvas-container');
    const pageNumDisplay = document.getElementById('page-num-display');
    
    let pdfDoc = null;
    let pageNum = 1;
    let pdfBytes = null;
    let annotations = []; // Array of {page, x, y, text}
    let currentScale = 1.5;

    // 1. Handle File Upload
    uploadInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        pdfBytes = await file.arrayBuffer();
        loadPDF(pdfBytes);
    });

    const loadPDF = async (data) => {
        pdfDoc = await pdfjsLib.getDocument({ data }).promise;
        pageNum = 1;
        renderPage(pageNum);
        placeholder.style.display = 'none';
        canvasContainer.style.display = 'block';
    };

    // 2. Render Page
    const renderPage = async (num) => {
        const page = await pdfDoc.getPage(num);
        const viewport = page.getViewport({ scale: currentScale });

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        const renderContext = {
            canvasContext: ctx,
            viewport: viewport
        };
        await page.render(renderContext).promise;
        
        pageNumDisplay.textContent = `Page: ${num} / ${pdfDoc.numPages}`;
        renderAnnotations();
    };

    // 3. Navigation
    document.getElementById('prev-page').addEventListener('click', () => {
        if (pageNum <= 1) return;
        pageNum--;
        renderPage(pageNum);
    });

    document.getElementById('next-page').addEventListener('click', () => {
        if (pageNum >= pdfDoc.numPages) return;
        pageNum++;
        renderPage(pageNum);
    });

    // 4. Add Text Annotation
    document.getElementById('add-text').addEventListener('click', () => {
        if (!pdfDoc) return alert('Please load a PDF first');
        
        const text = prompt('Enter text for annotation:');
        if (!text) return;

        // Place at center of current view for now
        const annot = {
            page: pageNum,
            x: canvas.width / 4, // Simple placement
            y: canvas.height / 4,
            text: text,
            id: Date.now()
        };
        annotations.push(annot);
        renderAnnotations();
    });

    const renderAnnotations = () => {
        // Clear previous annotation DOM elements
        const existing = canvasContainer.querySelectorAll('.text-annotation');
        existing.forEach(e => e.remove());

        // Filter and show for current page
        annotations.filter(a => a.page === pageNum).forEach(a => {
            const div = document.createElement('div');
            div.className = 'text-annotation';
            div.style.left = `${a.x}px`;
            div.style.top = `${a.y}px`;
            div.innerText = a.text;
            div.draggable = true;
            
            // Drag and drop logic
            div.onmousedown = (e) => {
                let shiftX = e.clientX - div.getBoundingClientRect().left;
                let shiftY = e.clientY - div.getBoundingClientRect().top;

                const onMouseMove = (e) => {
                    const rect = canvasContainer.getBoundingClientRect();
                    let newX = e.clientX - rect.left - shiftX;
                    let newY = e.clientY - rect.top - shiftY;
                    
                    div.style.left = newX + 'px';
                    div.style.top = newY + 'px';
                    a.x = newX;
                    a.y = newY;
                };

                document.addEventListener('mousemove', onMouseMove);
                document.onmouseup = () => {
                    document.removeEventListener('mousemove', onMouseMove);
                    document.onmouseup = null;
                };
            };

            canvasContainer.appendChild(div);
        });
    };

    // 5. Save/Download PDF (Using pdf-lib)
    document.getElementById('download-pdf').addEventListener('click', async () => {
        if (!pdfBytes) return;

        const { PDFDocument, rgb, StandardFonts } = PDFLib;
        const pdfDocToEdit = await PDFDocument.load(pdfBytes);
        const pages = pdfDocToEdit.getPages();
        const font = await pdfDocToEdit.embedFont(StandardFonts.Helvetica);

        // Apply all annotations
        annotations.forEach(a => {
            const page = pages[a.page - 1];
            const { width, height } = page.getSize();
            
            // Scale coordination: 
            // PDF-Lib uses points (1/72 inch)
            // Canvas uses pixels. We need to normalize.
            const scaleX = width / canvas.width;
            const scaleY = height / canvas.height;

            page.drawText(a.text, {
                x: a.x * scaleX,
                y: height - (a.y * scaleY) - 12, // Invert Y as PDF-Lib Y is from bottom
                size: 12,
                font: font,
                color: rgb(0, 0, 0),
            });
        });

        const modifiedBytes = await pdfDocToEdit.save();
        const blob = new Blob([modifiedBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'edited_document.pdf';
        a.click();
    });

    // Support Drag and Drop
    const dropZone = document.getElementById('drop-zone');
    dropZone.addEventListener('dragover', (e) => e.preventDefault());
    dropZone.addEventListener('drop', async (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type === 'application/pdf') {
            pdfBytes = await file.arrayBuffer();
            loadPDF(pdfBytes);
        }
    });
});
