/**
 * Archive Converter Logic
 * Handles: ZIP Extraction and Creation using JSZip
 */

document.addEventListener('DOMContentLoaded', () => {
    const zipUpload = document.getElementById('zip-upload');
    const fileAdd = document.getElementById('file-add');
    const fileList = document.getElementById('file-list');
    const emptyMsg = document.getElementById('empty-msg');
    const downloadBtn = document.getElementById('download-zip');
    const clearBtn = document.getElementById('clear-all');

    const zip = new JSZip();
    let currentFiles = []; // Array of {name, blob, size}

    // 1. Handle ZIP Extraction
    zipUpload.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        try {
            const loadedZip = await JSZip.loadAsync(file);
            clearGrid();
            
            loadedZip.forEach(async (relativePath, zipEntry) => {
                const blob = await zipEntry.async('blob');
                addFileToGrid({
                    name: relativePath,
                    blob: blob,
                    size: blob.size,
                    isFromArchive: true
                });
            });
        } catch (err) {
            alert('Error reading ZIP file: ' + err.message);
        }
    });

    // 2. Handle File Addition (for New ZIP)
    fileAdd.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        files.forEach(file => {
            addFileToGrid({
                name: file.name,
                blob: file,
                size: file.size,
                isFromArchive: false
            });
        });
        updateDownloadVisibility();
    });

    // 3. Add Item to UI
    const addFileToGrid = (fileObj) => {
        emptyMsg.style.display = 'none';
        currentFiles.push(fileObj);

        const item = document.createElement('div');
        item.className = 'file-item reveal';
        item.innerHTML = `
            <div class="file-info">
                <i class="fas ${getFileIcon(fileObj.name)} file-icon"></i>
                <div>
                    <div class="file-name">${fileObj.name}</div>
                    <div class="file-size">${formatBytes(fileObj.size)}</div>
                </div>
            </div>
            <div style="display: flex; gap: 15px; align-items: center;">
                <i class="fas fa-download" style="cursor:pointer; color: var(--accent-primary);" title="Download this file"></i>
                <i class="fas fa-trash remove-file" title="Remove"></i>
            </div>
        `;

        // Download individual file
        item.querySelector('.fa-download').onclick = () => {
            const url = URL.createObjectURL(fileObj.blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileObj.name;
            a.click();
            URL.revokeObjectURL(url);
        };

        // Remove file
        item.querySelector('.remove-file').onclick = () => {
            currentFiles = currentFiles.filter(f => f !== fileObj);
            item.remove();
            if (currentFiles.length === 0) {
                emptyMsg.style.display = 'block';
            }
            updateDownloadVisibility();
        };

        fileList.appendChild(item);
        setTimeout(() => item.classList.add('active'), 10);
    };

    const getFileIcon = (filename) => {
        const ext = filename.split('.').pop().toLowerCase();
        if (['jpg', 'png', 'gif', 'webp'].includes(ext)) return 'fa-file-image';
        if (['pdf'].includes(ext)) return 'fa-file-pdf';
        if (['txt', 'md'].includes(ext)) return 'fa-file-alt';
        return 'fa-file';
    };

    const formatBytes = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024, sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    // 4. Download Final ZIP
    downloadBtn.addEventListener('click', async () => {
        const newZip = new JSZip();
        currentFiles.forEach(f => {
            newZip.file(f.name, f.blob);
        });

        const content = await newZip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(content);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'archive.zip';
        a.click();
        URL.revokeObjectURL(url);
    });

    const updateDownloadVisibility = () => {
        downloadBtn.style.display = currentFiles.length > 0 ? 'block' : 'none';
    };

    const clearGrid = () => {
        currentFiles = [];
        const items = fileList.querySelectorAll('.file-item');
        items.forEach(i => i.remove());
        emptyMsg.style.display = 'block';
        updateDownloadVisibility();
    };

    clearBtn.addEventListener('click', clearGrid);
});
