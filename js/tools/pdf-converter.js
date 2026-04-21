/**
 * PDF Converter Logic
 * Handles: Converting multiple images and text files into a single PDF using jsPDF
 */

document.addEventListener('DOMContentLoaded', () => {
    const { jsPDF } = window.jspdf;
    
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const fileListContainer = document.getElementById('file-list-container');
    const fileList = document.getElementById('file-list');
    const convertBtn = document.getElementById('convert-btn');

    let filesToConvert = [];

    // 1. Upload Handling
    dropZone.addEventListener('click', () => fileInput.click());
    
    fileInput.addEventListener('change', (e) => {
        handleFiles(Array.from(e.target.files));
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--accent-primary)';
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.style.borderColor = 'var(--border-color)';
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--border-color)';
        handleFiles(Array.from(e.dataTransfer.files));
    });

    const handleFiles = (files) => {
        files.forEach(file => {
            if (file.type.startsWith('image/') || file.type === 'text/plain') {
                filesToConvert.push(file);
                addFileToUI(file);
            }
        });
        if (filesToConvert.length > 0) {
            fileListContainer.style.display = 'block';
        }
    };

    const addFileToUI = (file) => {
        const item = document.createElement('div');
        item.className = 'file-item';
        item.innerHTML = `
            <span><i class="fas ${file.type === 'text/plain' ? 'fa-file-alt' : 'fa-file-image'}"></i> ${file.name}</span>
            <i class="fas fa-trash remove-file"></i>
        `;
        
        item.querySelector('.remove-file').onclick = () => {
            filesToConvert = filesToConvert.filter(f => f !== file);
            item.remove();
            if (filesToConvert.length === 0) {
                fileListContainer.style.display = 'none';
            }
        };

        fileList.appendChild(item);
    };

    // 2. Conversion Logic
    convertBtn.addEventListener('click', async () => {
        if (filesToConvert.length === 0) return;

        convertBtn.disabled = true;
        convertBtn.innerHTML = 'Converting... <i class="fas fa-spinner fa-spin"></i>';

        const doc = new jsPDF();
        let isFirstPage = true;

        for (const file of filesToConvert) {
            if (!isFirstPage) doc.addPage();
            isFirstPage = false;

            if (file.type.startsWith('image/')) {
                await addImageToPdf(doc, file);
            } else if (file.type === 'text/plain') {
                await addTextToPdf(doc, file);
            }
        }

        doc.save('converted_document.pdf');
        
        // Reset Button
        convertBtn.disabled = false;
        convertBtn.innerHTML = 'Convert and Download PDF';
    });

    const addImageToPdf = (doc, file) => {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const pageWidth = doc.internal.pageSize.getWidth();
                    const pageHeight = doc.internal.pageSize.getHeight();
                    
                    // Maintain aspect ratio
                    const ratio = img.width / img.height;
                    let width = pageWidth - 20; // Margin
                    let height = width / ratio;
                    
                    if (height > pageHeight - 20) {
                        height = pageHeight - 20;
                        width = height * ratio;
                    }

                    doc.addImage(e.target.result, 'JPEG', 10, 10, width, height);
                    resolve();
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        });
    };

    const addTextToPdf = (doc, file) => {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const text = e.target.result;
                const margin = 10;
                const width = doc.internal.pageSize.getWidth() - (margin * 2);
                
                // Simple wrapping and splitting
                const lines = doc.splitTextToSize(text, width);
                doc.text(lines, margin, 20);
                resolve();
            };
            reader.readAsText(file);
        });
    };
});
