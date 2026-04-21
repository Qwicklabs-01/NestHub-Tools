/**
 * PDF Merger Logic
 * Handles: multi-file management and binary merging via pdf-lib
 */

document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const fileList = document.getElementById('file-list');
    const btnMerge = document.getElementById('btn-merge');
    const loading = document.getElementById('loading');

    let files = [];

    const updateUI = () => {
        fileList.innerHTML = '';
        files.forEach((f, idx) => {
            const item = document.createElement('div');
            item.className = 'file-item';
            item.innerHTML = `
                <div class="file-info">
                    <i class="fas fa-file-pdf" style="color:#e74c3c;"></i>
                    <span>${f.name}</span>
                    <span style="opacity:0.5; font-size:0.7rem;">(${(f.size/1024/1024).toFixed(2)} MB)</span>
                </div>
                <div class="file-actions">
                    <i class="fas fa-chevron-up btn-move" onclick="moveUp(${idx})"></i>
                    <i class="fas fa-chevron-down btn-move" onclick="moveDown(${idx})"></i>
                    <i class="fas fa-times btn-remove" onclick="removeFile(${idx})"></i>
                </div>
            `;
            fileList.appendChild(item);
        });

        if (files.length >= 2) {
            btnMerge.style.opacity = '1';
            btnMerge.style.pointerEvents = 'all';
        } else {
            btnMerge.style.opacity = '0.5';
            btnMerge.style.pointerEvents = 'none';
        }
    };

    window.moveUp = (idx) => {
        if (idx === 0) return;
        [files[idx], files[idx-1]] = [files[idx-1], files[idx]];
        updateUI();
    };

    window.moveDown = (idx) => {
        if (idx === files.length - 1) return;
        [files[idx], files[idx+1]] = [files[idx+1], files[idx]];
        updateUI();
    };

    window.removeFile = (idx) => {
        files.splice(idx, 1);
        updateUI();
    };

    // Upload handling
    dropZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
        const newFiles = Array.from(e.target.files);
        files = [...files, ...newFiles];
        updateUI();
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.background = '#3498db11';
    });
    dropZone.addEventListener('dragleave', () => {
        dropZone.style.background = 'var(--bg-secondary)';
    });
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.background = 'var(--bg-secondary)';
        const dropped = Array.from(e.dataTransfer.files).filter(f => f.type === 'application/pdf');
        files = [...files, ...dropped];
        updateUI();
    });

    // MERGE LOGIC
    btnMerge.addEventListener('click', async () => {
        if (files.length < 2) return;
        
        loading.style.display = 'flex';

        try {
            const { PDFDocument } = PDFLib;
            const mergedPdf = await PDFDocument.create();

            for (const file of files) {
                const pdfBytes = await file.arrayBuffer();
                const pdf = await PDFDocument.load(pdfBytes);
                const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
                copiedPages.forEach((page) => mergedPdf.addPage(page));
            }

            const mergedPdfBytes = await mergedPdf.save();
            
            // Trigger download
            const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `merged_${new Date().getTime()}.pdf`;
            a.click();
            URL.revokeObjectURL(url);

        } catch (err) {
            console.error(err);
            alert('Error merging PDFs. Ensure files are not corrupted or encrypted.');
        } finally {
            loading.style.display = 'none';
        }
    });

});
