/**
 * Book Reader Tool Logic
 * Handles: EPUB (epub.js) and PDF (pdf.js) reading, Themes, and Font sizing
 */

document.addEventListener('DOMContentLoaded', () => {
    const uploadInput = document.getElementById('book-upload');
    const viewer = document.getElementById('viewer');
    const epubContainer = document.getElementById('epub-viewer-container');
    const pdfCanvas = document.getElementById('pdf-viewer-canvas');
    const uploadPrompt = document.getElementById('upload-prompt');
    const tocView = document.getElementById('toc-view');
    const tocList = document.getElementById('toc-list');
    const pagingControls = document.getElementById('paging-controls');
    const readerRoot = document.getElementById('reader-root');
    const pageInfo = document.getElementById('page-info');

    let currentBook = null;
    let rendition = null;
    let pdfDoc = null;
    let pdfPageNum = 1;
    let fontSize = 100;

    // 1. File Upload Handling
    uploadInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        resetReader();
        
        if (file.type === 'application/epub+zip' || file.name.endsWith('.epub')) {
            loadEpub(file);
        } else if (file.type === 'application/pdf') {
            loadPdf(file);
        } else {
            alert('Unsupported file format. Please upload an EPUB or PDF.');
        }
    });

    const resetReader = () => {
        uploadPrompt.style.display = 'none';
        epubContainer.style.display = 'none';
        pdfCanvas.style.display = 'none';
        tocView.style.display = 'none';
        pagingControls.style.display = 'none';
        if (rendition) rendition.destroy();
        pdfDoc = null;
    };

    // 2. EPUB Logic (epub.js)
    const loadEpub = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const data = e.target.result;
            currentBook = ePub(data);
            rendition = currentBook.renderTo("epub-viewer-container", {
                width: "100%",
                height: "100%",
                flow: "paginated",
                manager: "default"
            });

            rendition.display();
            epubContainer.style.display = 'block';
            pagingControls.style.display = 'flex';
            tocView.style.display = 'block';

            // Load TOC
            currentBook.loaded.navigation.then((nav) => {
                tocList.innerHTML = '';
                nav.toc.forEach((chapter) => {
                    const li = document.createElement('li');
                    li.style.cursor = 'pointer';
                    li.style.margin = '10px 0';
                    li.textContent = chapter.label;
                    li.onclick = () => rendition.display(chapter.href);
                    tocList.appendChild(li);
                });
            });

            // Update Page Info
            rendition.on("relocated", (location) => {
                pageInfo.textContent = `Progress: ${Math.round(location.start.percentage * 100)}%`;
            });
        };
        reader.readAsArrayBuffer(file);
    };

    // 3. PDF Logic (pdf.js)
    const loadPdf = async (file) => {
        const pdfjsLib = window['pdfjs-dist/build/pdf'];
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

        const data = await file.arrayBuffer();
        pdfDoc = await pdfjsLib.getDocument({ data }).promise;
        
        pdfPageNum = 1;
        pdfCanvas.style.display = 'block';
        pagingControls.style.display = 'flex';
        renderPdfPage(pdfPageNum);
    };

    const renderPdfPage = async (num) => {
        const page = await pdfDoc.getPage(num);
        const viewport = page.getViewport({ scale: 1.5 });
        const ctx = pdfCanvas.getContext('2d');
        
        pdfCanvas.height = viewport.height;
        pdfCanvas.width = viewport.width;

        await page.render({ canvasContext: ctx, viewport: viewport }).promise;
        pageInfo.textContent = `Page ${num} of ${pdfDoc.numPages}`;
    };

    // 4. Navigation
    document.getElementById('prev-page').addEventListener('click', () => {
        if (rendition) rendition.prev();
        if (pdfDoc && pdfPageNum > 1) {
            pdfPageNum--;
            renderPdfPage(pdfPageNum);
        }
    });

    document.getElementById('next-page').addEventListener('click', () => {
        if (rendition) rendition.next();
        if (pdfDoc && pdfPageNum < pdfDoc.numPages) {
            pdfPageNum++;
            renderPdfPage(pdfPageNum);
        }
    });

    // 5. Themes
    const themeSelect = document.getElementById('reader-theme');
    themeSelect.addEventListener('change', (e) => {
        const theme = e.target.value;
        readerRoot.classList.remove('theme-light', 'theme-dark', 'theme-sepia');
        readerRoot.classList.add(`theme-${theme}`);
        
        // EPUB.js specific style injection
        if (rendition) {
            let styles = { body: {} };
            if (theme === 'dark') styles.body = { 'background': '#1a1a1a', 'color': '#d1d1d1' };
            if (theme === 'sepia') styles.body = { 'background': '#f4ecd8', 'color': '#5b4636' };
            if (theme === 'light') styles.body = { 'background': '#ffffff', 'color': '#333' };
            rendition.themes.register(theme, styles);
            rendition.themes.select(theme);
        }
    });

    // 6. Font Size
    const updateFontSize = () => {
        if (rendition) rendition.themes.fontSize(`${fontSize}%`);
        // For PDF we'd need to re-render with different scale, but PDF text size is static relative to page
    };

    document.getElementById('font-increase').addEventListener('click', () => {
        fontSize += 10;
        updateFontSize();
    });

    document.getElementById('font-decrease').addEventListener('click', () => {
        if (fontSize > 50) fontSize -= 10;
        updateFontSize();
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') document.getElementById('prev-page').click();
        if (e.key === 'ArrowRight') document.getElementById('next-page').click();
    });
});
