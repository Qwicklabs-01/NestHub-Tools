/**
 * PDF Splitter Logic
 * Handles: Range parsing, selective page extraction, and bulk ZIP splitting
 */

document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const settingsPane = document.getElementById('settings-pane');
    const filenameDisp = document.getElementById('filename');
    
    const modeBtns = document.querySelectorAll('.mode-btn');
    const rangeGroup = document.getElementById('range-group');
    const rangeInput = document.getElementById('page-range');
    
    const btnProcess = document.getElementById('btn-process');
    const loading = document.getElementById('loading');

    let currentFile = null;
    let currentMode = 'range';
    let totalPages = 0;

    const parseRange = (input, max) => {
        const indices = [];
        const parts = input.split(',').map(p => p.trim());
        
        parts.forEach(part => {
            if (part.includes('-')) {
                const [start, end] = part.split('-');
                let s = parseInt(start) || 1;
                let e = parseInt(end) || max;
                if (!end && part.endsWith('-')) e = max;
                
                for (let i = s; i <= e; i++) {
                    if (i >= 1 && i <= max) indices.push(i - 1);
                }
            } else {
                const n = parseInt(part);
                if (n >= 1 && n <= max) indices.push(n - 1);
            }
        });
        
        return [...new Set(indices)]; // Remove duplicates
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
                totalPages = pdf.getPageCount();
                filenameDisp.textContent = `${file.name} (${totalPages} Pages)`;
                settingsPane.style.display = 'block';
                dropZone.style.display = 'none';
            } catch (err) {
                alert('Error loading PDF. It might be encrypted or corrupted.');
            } finally {
                loading.style.display = 'none';
            }
        }
    });

    // Mode Toggle
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMode = btn.dataset.mode;
            rangeGroup.style.opacity = currentMode === 'range' ? '1' : '0.3';
            rangeInput.disabled = currentMode === 'all';
        });
    });

    // PROCESS
    btnProcess.addEventListener('click', async () => {
        if (!currentFile) return;
        loading.style.display = 'flex';

        try {
            const { PDFDocument } = PDFLib;
            const sourceBytes = await currentFile.arrayBuffer();
            const sourceDoc = await PDFDocument.load(sourceBytes);

            if (currentMode === 'range') {
                const targets = parseRange(rangeInput.value, totalPages);
                if (targets.length === 0) throw new Error('Invalid page range');

                const newDoc = await PDFDocument.create();
                const copiedPages = await newDoc.copyPages(sourceDoc, targets);
                copiedPages.forEach(p => newDoc.addPage(p));

                const bytes = await newDoc.save();
                downloadBlob(bytes, `extracted_${currentFile.name}`, 'application/pdf');

            } else {
                // Split All - Create ZIP
                const zip = new JSZip();
                for (let i = 0; i < totalPages; i++) {
                    const newDoc = await PDFDocument.create();
                    const [page] = await newDoc.copyPages(sourceDoc, [i]);
                    newDoc.addPage(page);
                    const bytes = await newDoc.save();
                    zip.file(`page_${i + 1}.pdf`, bytes);
                }
                const content = await zip.generateAsync({ type: 'blob' });
                downloadBlob(content, `split_${currentFile.name.replace('.pdf', '')}.zip`, 'application/zip');
            }

        } catch (err) {
            console.error(err);
            alert(`Split failed: ${err.message}`);
        } finally {
            loading.style.display = 'none';
        }
    });

    const downloadBlob = (data, name, type) => {
        const blob = new Blob([data], { type: type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.click();
        URL.revokeObjectURL(url);
    };
});
