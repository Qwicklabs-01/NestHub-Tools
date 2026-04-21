/**
 * Presenter Editor Logic
 * Handles: Slide state management, UI rendering, Presentation mode
 */

document.addEventListener('DOMContentLoaded', () => {
    const thumbList = document.getElementById('thumbnail-list');
    const editorTitle = document.getElementById('slide-title');
    const editorSubtitle = document.getElementById('slide-subtitle');
    const addSlideBtn = document.getElementById('add-slide');
    const playBtn = document.getElementById('play-presentation');
    const previewOverlay = document.getElementById('preview-overlay');
    const previewInner = document.getElementById('preview-inner');

    let slides = [
        { title: 'Welcome to NestHub', subtitle: 'Double click to edit this presentation' }
    ];
    let currentIndex = 0;

    // 1. Initialize Presentation
    const init = () => {
        renderThumbnails();
        loadSlide(0);
    };

    // 2. Render Thumbnails
    const renderThumbnails = () => {
        // Remove old buttons except the "Add Slide" button
        const oldThumbs = thumbList.querySelectorAll('.slide-thumb');
        oldThumbs.forEach(t => t.remove());

        slides.forEach((s, index) => {
            const thumb = document.createElement('div');
            thumb.className = `slide-thumb ${index === currentIndex ? 'active' : ''}`;
            thumb.innerHTML = `
                <span>${index + 1}</span>
                <div class="delete-slide" data-index="${index}">&times;</div>
            `;
            thumb.addEventListener('click', (e) => {
                if (e.target.classList.contains('delete-slide')) {
                    deleteSlide(index);
                } else {
                    saveCurrentSlide();
                    currentIndex = index;
                    loadSlide(index);
                    renderThumbnails();
                }
            });
            thumbList.insertBefore(thumb, addSlideBtn);
        });
    };

    // 3. Load Slide into Editor
    const loadSlide = (index) => {
        const slide = slides[index];
        editorTitle.innerText = slide.title;
        editorSubtitle.innerText = slide.subtitle;
    };

    // 4. Save Current Content to State
    const saveCurrentSlide = () => {
        if (slides[currentIndex]) {
            slides[currentIndex].title = editorTitle.innerText;
            slides[currentIndex].subtitle = editorSubtitle.innerText;
        }
    };

    // Handle real-time input to keep state updated
    editorTitle.addEventListener('input', saveCurrentSlide);
    editorSubtitle.addEventListener('input', saveCurrentSlide);

    // 5. Actions
    addSlideBtn.addEventListener('click', () => {
        saveCurrentSlide();
        slides.push({ title: 'New Slide', subtitle: 'Click to add content' });
        currentIndex = slides.length - 1;
        renderThumbnails();
        loadSlide(currentIndex);
    });

    const deleteSlide = (index) => {
        if (slides.length <= 1) return alert('Cannot delete the last slide');
        slides.splice(index, 1);
        if (currentIndex >= slides.length) currentIndex = slides.length - 1;
        renderThumbnails();
        loadSlide(currentIndex);
    };

    // 6. Presentation Mode
    let previewIndex = 0;

    playBtn.addEventListener('click', () => {
        saveCurrentSlide();
        previewIndex = 0;
        showPreviewSlide(0);
        previewOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    const showPreviewSlide = (idx) => {
        const s = slides[idx];
        previewInner.innerHTML = `
            <h1 style="font-size: 5rem; margin-bottom: 30px;">${s.title}</h1>
            <p style="font-size: 2.5rem; opacity: 0.8;">${s.subtitle}</p>
        `;
    };

    // Keyboard Navigation for Presentation
    document.addEventListener('keydown', (e) => {
        if (previewOverlay.style.display === 'flex') {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                if (previewIndex < slides.length - 1) {
                    previewIndex++;
                    showPreviewSlide(previewIndex);
                }
            } else if (e.key === 'ArrowLeft') {
                if (previewIndex > 0) {
                    previewIndex--;
                    showPreviewSlide(previewIndex);
                }
            } else if (e.key === 'Escape') {
                previewOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }
    });

    // 7. Export JSON
    document.getElementById('export-json').addEventListener('click', () => {
        saveCurrentSlide();
        const dataStr = JSON.stringify(slides, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'presentation.json';
        a.click();
    });

    init();
});
